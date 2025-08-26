import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPartnerDetails, updatePartner, verifyPartner, activatePartner, deactivatePartner } from '../api';
import { Partner } from '../types';
import toast from 'react-hot-toast';
import Invoice from './Invoice';
import Certificate from './Certificate';
import Header from './partner/Header';
import MembershipPlan from './partner/MembershipPlan';
import PersonalInfo from './partner/PersonalInfo';
import CompanyDetails from './partner/CompanyDetails';
import BranchDetails from './partner/BranchDetails';
import Documents from './partner/Documents';
import EditModal from './partner/EditModal';
import StatusActions from './partner/StatusActions';
import html2pdf from 'html2pdf.js';

export default function PartnerDetails() {
  const [partner, setPartner] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(true);
  const [showInvoice, setShowInvoice] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Partner>>({});
  const [activationDates, setActivationDates] = useState({
    from: new Date().toISOString().split('T')[0],
    to: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
  });
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) return;
    fetchPartnerDetails(id);
  }, [id]);

  useEffect(() => {
    if (partner) {
      setEditForm({
        membershipPlan: partner.membershipPlan,
        companyName: partner.companyName,
        email: partner.email,
        phoneNumber: partner.phoneNumber,
        webpage: partner.webpage || '',
        vat: partner.vat || '',
        employeeNumber: partner.employeeNumber || '',
        servicesProvided: partner.servicesProvided,
        logo: partner.logo || '',
        companyCertificate: partner.companyCertificate || '',
        professionalLicense: partner.professionalLicense || '',
        address: partner.address || ''
      });
    }
  }, [partner]);

  const fetchPartnerDetails = async (partnerId: string) => {
    try {
      const data = await getPartnerDetails(partnerId);
      setPartner(data);
    } catch (error) {
      console.error('Error fetching partner details:', error);
      toast.error('Failed to load partner details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () => {
    if (!partner?.verified) {
      toast.error('Partner must be verified before editing');
      return;
    }
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !partner?.verified) return;

    try {
      const changedFields = Object.entries(editForm).filter(([key, value]) => {
        const originalValue = partner[key as keyof Partner];
        return value !== originalValue && value !== '';
      });

      for (const [field, value] of changedFields) {
        let parsedValue: any = value;
        
        // Parse employeeNumber as integer
        if (field === 'employeeNumber' && value !== null && value !== '') {
          const parsed = parseInt(value as string, 10);
          if (isNaN(parsed)) {
            toast.error('Employee number must be a valid number');
            return;
          }
          parsedValue = parsed;
        }
        
        await updatePartner(id, field as keyof Partner, parsedValue);
      }

      toast.success('Profile updated successfully');
      fetchPartnerDetails(id);
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating partner:', error);
      toast.error('Failed to update profile');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleVerify = async () => {
    if (!id || !partner) return;
    try {
      await verifyPartner(id);
      toast.success('Partner verified successfully');
      fetchPartnerDetails(id);
    } catch (error) {
      console.error('Error verifying partner:', error);
      toast.error('Failed to verify partner');
    }
  };

  const handleActivate = async (from: string, to: string) => {
    if (!id || !partner) return;
    try {
      await activatePartner(id, from, to);
      toast.success('Partner activated successfully');
      fetchPartnerDetails(id);
    } catch (error) {
      console.error('Error activating partner:', error);
      toast.error('Failed to activate partner');
    }
  };

  const handleDeactivate = async () => {
    if (!id || !partner) return;
    try {
      await deactivatePartner(id);
      toast.success('Partner deactivated successfully');
      fetchPartnerDetails(id);
    } catch (error) {
      console.error('Error deactivating partner:', error);
      toast.error('Failed to deactivate partner');
    }
  };

  const handleDownload = async (type: 'logo' | 'companyCertificate' | 'professionalLicense', fileName: string) => {
    if (!partner) {
      toast.error('Partner information not available');
      return;
    }

    const documentUrl = partner[type];
    if (!documentUrl) {
      toast.error('Document not available');
      return;
    }

    try {
      // Validate URL format and ensure it's absolute
      let url: URL;
      try {
        url = new URL(documentUrl);
      } catch {
        // If the URL is relative, construct absolute URL
        try {
          url = new URL(documentUrl, window.location.origin);
        } catch {
          throw new Error('Invalid document URL format');
        }
      }

      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'Accept': 'application/octet-stream, application/pdf, image/*',
        },
        mode: 'cors', // Explicitly set CORS mode
      });

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType) {
        throw new Error('No content type received from server');
      }

      // Allow for more content types
      const validContentTypes = ['application/', 'image/'];
      if (!validContentTypes.some(type => contentType.includes(type))) {
        throw new Error(`Unexpected content type: ${contentType}`);
      }

      const blob = await response.blob();
      if (blob.size === 0) {
        throw new Error('Empty file received');
      }
      
      // Create a temporary link element
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = fileName;
      
      // Append to document, click, and cleanup
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup the URL object
      window.URL.revokeObjectURL(downloadUrl);
      
      toast.success('Document downloaded successfully');
    } catch (error) {
      console.error('Error downloading document:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      toast.error(`Failed to download document: ${errorMessage}`);
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  if (!partner) {
    return <div className="p-8">Partner not found</div>;
  }

  if (showInvoice) {
    return (
      <div className="fixed inset-0 bg-gray-100 dark:bg-dark-900 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => setShowInvoice(false)}
              className="flex items-center text-gray-600 dark:text-dark-200 hover:text-gray-900 dark:hover:text-white"
            >
              Back
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('invoice');
                if (!element) return;
                html2pdf().from(element).save(`invoice-${partner.identifier.slice(0, 8)}.pdf`);
                setShowInvoice(false);
                toast.success('Invoice exported successfully');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-900 dark:hover:bg-gray-100"
            >
              Export PDF
            </button>
          </div>
          <Invoice partner={partner} />
        </div>
      </div>
    );
  }

  if (showCertificate) {
    return (
      <div className="fixed inset-0 bg-gray-100 dark:bg-dark-900 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => setShowCertificate(false)}
              className="flex items-center text-gray-600 dark:text-dark-200 hover:text-gray-900 dark:hover:text-white"
            >
              Back
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('certificate');
                if (!element) return;
                html2pdf().from(element).save(`certificate-${partner.identifier.slice(0, 8)}.pdf`);
                setShowCertificate(false);
                toast.success('Certificate exported successfully');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-900 dark:hover:bg-gray-100"
            >
              Export PDF
            </button>
          </div>
          <Certificate partner={partner} />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-[#F9FAFB] dark:bg-dark-900">
      <Header
        identifier={partner.identifier}
        companyName={partner.companyName}
        isVerified={partner.verified}
        onBack={() => navigate('/dashboard')}
        onEditClick={handleEditClick}
        onShowInvoice={() => setShowInvoice(true)}
        onShowCertificate={() => setShowCertificate(true)}
      />

      <div className="grid gap-6">
        <StatusActions
          isVerified={partner.verified}
          isActivated={partner.activated}
          onVerify={handleVerify}
          onActivate={handleActivate}
          onDeactivate={handleDeactivate}
          activationDates={activationDates}
          onDateChange={(type, value) => 
            setActivationDates(prev => ({ ...prev, [type]: value }))
          }
        />
        <MembershipPlan plan={partner.membershipPlan} />
        <PersonalInfo
          companyName={partner.companyName}
          phoneNumber={partner.phoneNumber}
          email={partner.email}
          webpage={partner.webpage}
        />
        <CompanyDetails
          phoneNumber={partner.phoneNumber}
          employeeNumber={partner.employeeNumber}
        />
        <BranchDetails branches={partner.branches} />
        <Documents
          logo={partner.logo}
          companyCertificate={partner.companyCertificate}
          professionalLicense={partner.professionalLicense}
          onDownload={handleDownload}
        />
      </div>

      <EditModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleEditSubmit}
        formData={editForm}
        onChange={handleInputChange}
      />
    </div>
  );
}