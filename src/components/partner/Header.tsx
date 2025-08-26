import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  identifier: string;
  companyName: string;
  isVerified: boolean;
  onBack: () => void;
  onEditClick: () => void;
  onShowInvoice: () => void;
  onShowCertificate: () => void;
}

const Header: React.FC<HeaderProps> = ({
  identifier,
  companyName,
  isVerified,
  onBack,
  onEditClick,
  onShowInvoice,
  onShowCertificate
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 dark:text-dark-200 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          #{identifier.slice(0, 3)} {companyName}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={onEditClick}
          disabled={!isVerified}
          className={`px-4 py-2 text-sm font-medium ${
            isVerified 
              ? 'text-gray-700 dark:text-white bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 hover:bg-gray-50 dark:hover:bg-dark-600' 
              : 'text-gray-400 dark:text-dark-400 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 cursor-not-allowed'
          } rounded-lg`}
          title={!isVerified ? "Partner must be verified before editing" : ""}
        >
          Edit Profile
        </button>
        <button 
          onClick={onShowCertificate}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-white bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-600"
        >
          Certificate
        </button>
        <button 
          onClick={onShowInvoice}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-white bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-600"
        >
          Invoice
        </button>
      </div>
    </div>
  );
};

export default Header;