import React from 'react';
import { Check, X, Ban } from 'lucide-react';
import DatePicker from '../common/DatePicker';

interface StatusActionsProps {
  isVerified: boolean;
  isActivated: boolean;
  onVerify: () => void;
  onActivate: (from: string, to: string) => void;
  onDeactivate: () => void;
  activationDates: {
    from: string;
    to: string;
  };
  onDateChange: (type: 'from' | 'to', value: string) => void;
}

const StatusActions: React.FC<StatusActionsProps> = ({
  isVerified,
  isActivated,
  onVerify,
  onActivate,
  onDeactivate,
  activationDates,
  onDateChange,
}) => {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Partner Status</h2>
      
      {!isVerified && (
        <div className="mb-4">
          <button
            onClick={onVerify}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-900 dark:hover:bg-gray-100"
          >
            <Check className="h-4 w-4 mr-2" />
            Verify Partner
          </button>
        </div>
      )}

      {isVerified && !isActivated && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <DatePicker
              label="Active From"
              value={activationDates.from}
              onChange={(value) => onDateChange('from', value)}
            />
            <DatePicker
              label="Active Until"
              value={activationDates.to}
              onChange={(value) => onDateChange('to', value)}
              min={activationDates.from}
            />
          </div>
          <button
            onClick={() => onActivate(activationDates.from, activationDates.to)}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-900 dark:hover:bg-gray-100"
          >
            <Check className="h-4 w-4 mr-2" />
            Activate Partner
          </button>
        </div>
      )}

      {isVerified && isActivated && (
        <div>
          <button
            onClick={onDeactivate}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-900 dark:hover:bg-gray-100"
          >
            <Ban className="h-4 w-4 mr-2" />
            Deactivate Partner
          </button>
        </div>
      )}
    </div>
  );
};

export default StatusActions;