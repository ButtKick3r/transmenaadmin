import React from 'react';
import { User, Phone, Mail, Globe } from 'lucide-react';

interface PersonalInfoProps {
  companyName: string;
  phoneNumber: string;
  email: string;
  webpage: string | null;
}

const PersonalInfo: React.FC<PersonalInfoProps> = ({ companyName, phoneNumber, email, webpage }) => {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Personal Info</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <User className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{companyName}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <Phone className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{phoneNumber}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <Mail className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{email}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-dark-200">
          <Globe className="h-5 w-5 text-gray-400 dark:text-dark-400" />
          <span>{webpage || 'No webpage'}</span>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;