import React from 'react';
import { MapPin, Phone, Users } from 'lucide-react';

interface CompanyDetailsProps {
  phoneNumber: string;
  employeeNumber: string | null;
}

const CompanyDetails: React.FC<CompanyDetailsProps> = ({ phoneNumber, employeeNumber }) => {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Company Details</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <MapPin className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>Location not specified</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <Phone className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{phoneNumber}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <MapPin className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>Address not specified</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <Users className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{employeeNumber || 'Employee count not specified'}</span>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;