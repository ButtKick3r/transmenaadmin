import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Branch } from '../../types';

interface BranchDetailsProps {
  branches: Branch[];
}

const BranchDetails: React.FC<BranchDetailsProps> = ({ branches }) => {
  if (branches.length === 0) return null;

  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Branch Details</h2>
      {branches.map((branch, index) => (
        <div key={index} className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
            <Mail className="h-5 w-5 text-gray-400 dark:text-dark-400" />
            <span>{branch.user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
            <Phone className="h-5 w-5 text-gray-400 dark:text-dark-400" />
            <span>{branch.phoneNumber}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
            <MapPin className="h-5 w-5 text-gray-400 dark:text-dark-400" />
            <span>{branch.country}, {branch.city}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
            <MapPin className="h-5 w-5 text-gray-400 dark:text-dark-400" />
            <span>{branch.address}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BranchDetails;