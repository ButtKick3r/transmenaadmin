import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPartners } from '../../api';
import { Partner } from '../../types';
import axios from 'axios';
import PartnersTable from './PartnersTable';
import PageHeader from '../common/PageHeader';
import { Filter, Check } from 'lucide-react';

const MEMBERSHIP_PLANS = ['FREE', 'FREIGHT_FORWARDER', 'CLEARANCE', 'TRANSPORTATION', 'CARRIER'];

export default function Dashboard() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const partnersPerPage = 10;
  const navigate = useNavigate();

  const fetchPartners = async () => {
    try {
      setLoading(true);
      const data = await getPartners(selectedPlan ? [selectedPlan] : undefined);
      setPartners(data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchPartners();
  }, [navigate, selectedPlan]);

  const indexOfLastPartner = currentPage * partnersPerPage;
  const indexOfFirstPartner = indexOfLastPartner - partnersPerPage;
  const currentPartners = partners.slice(indexOfFirstPartner, indexOfLastPartner);
  const totalPages = Math.ceil(partners.length / partnersPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handlePlanChange = (plan: string | null) => {
    setSelectedPlan(plan);
    setCurrentPage(1);
    setShowFilter(false);
  };

  const getPlanLabel = (plan: string) => {
    switch (plan) {
      case 'FREE':
        return 'Free';
      case 'FREIGHT_FORWARDER':
        return 'Freight Forwarder';
      case 'CLEARANCE':
        return 'Clearance';
      case 'TRANSPORTATION':
        return 'Transportation';
      case 'CARRIER':
        return 'Carrier';
      default:
        return plan;
    }
  };

  const getCurrentPlanLabel = () => {
    return selectedPlan ? getPlanLabel(selectedPlan) : 'All Plans';
  };

  return (
    <div className="p-8 bg-gray-100 dark:bg-dark-900 min-h-screen">
      <PageHeader title="Dashboard" />

      <div className="flex items-center justify-end mb-6">
        <div className="relative">
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-3 py-[6px] bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg text-sm text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700"
          >
            <Filter className="h-4 w-4" />
            {getCurrentPlanLabel()}
          </button>
          
          {showFilter && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-dark-800 rounded-lg shadow-lg border border-gray-200 dark:border-dark-700 z-50">
              <div className="py-1">
                <button
                  onClick={() => handlePlanChange(null)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700 flex items-center justify-between"
                >
                  All Plans
                  {!selectedPlan && <Check className="h-4 w-4 text-black dark:text-white" />}
                </button>
                {MEMBERSHIP_PLANS.map((plan) => (
                  <button
                    key={plan}
                    onClick={() => handlePlanChange(plan)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700 flex items-center justify-between"
                  >
                    {getPlanLabel(plan)}
                    {selectedPlan === plan && <Check className="h-4 w-4 text-black dark:text-white" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <PartnersTable
        partners={currentPartners}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}