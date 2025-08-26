import React from 'react';

interface MembershipPlanProps {
  plan: string | null;
}

const MembershipPlan: React.FC<MembershipPlanProps> = ({ plan }) => {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Membership Plan</h2>
      <ul className="list-disc list-inside text-gray-600 dark:text-dark-200">
        <li>{plan || 'No plan specified'}</li>
      </ul>
    </div>
  );
};

export default MembershipPlan;