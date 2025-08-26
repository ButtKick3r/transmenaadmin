import React from 'react';

const TableHeader: React.FC = () => {
  return (
    <thead>
      <tr>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Number</th>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Client</th>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Type</th>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Status</th>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Date Ended</th>
        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Actions</th>
      </tr>
    </thead>
  );
};

export default TableHeader;