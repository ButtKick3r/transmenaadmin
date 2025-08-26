import React from 'react';

type StatusBadgeProps = {
  status: 'Activated' | 'Inactive' | 'Review' | 'Waiting For Payment';
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'Activated':
        return 'bg-[#00B728] text-white';
      case 'Inactive':
        return 'bg-[#FF5C5C] text-white';
      case 'Review':
        return 'bg-[#FFB800] text-white';
      case 'Waiting For Payment':
        return 'bg-[#3B82F6] text-white';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;