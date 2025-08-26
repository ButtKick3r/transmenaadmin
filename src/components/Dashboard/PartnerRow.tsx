import React from 'react';
import { Partner } from '../../types';
import { format } from 'date-fns';
import StatusBadge from './StatusBadge';
import { useNavigate } from 'react-router-dom';

type PartnerRowProps = {
  partner: Partner;
  index: number;
  currentPage: number;
};

const PartnerRow: React.FC<PartnerRowProps> = ({ partner, index, currentPage }) => {
  const navigate = useNavigate();
  
  const getStatusText = (partner: Partner): 'Activated' | 'Inactive' | 'Review' | 'Waiting For Payment' => {
    if (!partner.verified) {
      return 'Review';
    }
    
    if (!partner.activated) {
      return 'Waiting For Payment';
    }
    
    if (partner.activeUntil) {
      const expiryDate = new Date(partner.activeUntil);
      const now = new Date();
      if (expiryDate < now) {
        return 'Inactive';
      }
    }
    
    return 'Activated';
  };

  return (
    <tr className={index % 2 === 0 ? 'bg-gray-50 dark:bg-dark-900' : 'bg-white dark:bg-dark-800'}>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">
        {(currentPage - 1) * 10 + index + 1}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">{partner.companyName}</td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">{partner.membershipPlan}</td>
      <td className="px-6 py-4">
        <StatusBadge status={getStatusText(partner)} />
      </td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">
        {partner.activeUntil ? format(new Date(partner.activeUntil), 'dd/MM/yyyy') : '--/--/----'}
      </td>
      <td className="px-6 py-4 text-sm">
        <button 
          onClick={() => navigate(`/partner/${partner.identifier}`)}
          className="text-gray-400 hover:text-gray-600 dark:text-dark-400 dark:hover:text-dark-200"
        >
          More Details
        </button>
      </td>
    </tr>
  );
};

export default PartnerRow;