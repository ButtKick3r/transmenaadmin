import React, { useState } from 'react';
import { Search, Filter, Check } from 'lucide-react';

type SearchBarProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedPlan?: string | null;
  onPlanChange?: (plan: string | null) => void;
  availablePlans?: string[];
};

const SearchBar: React.FC<SearchBarProps> = ({ 
  searchTerm, 
  onSearchChange, 
  selectedPlan, 
  onPlanChange,
  availablePlans 
}) => {
  const [showFilter, setShowFilter] = useState(false);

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
    <div className="flex items-center gap-2">
      <div className="relative">
        <input
          type="text"
          placeholder="Search"
          className="w-[200px] pr-8 pl-3 py-[6px] border border-gray-200 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white placeholder-gray-400 dark:placeholder-dark-400"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400 dark:text-dark-400" />
        </div>
      </div>
      {availablePlans && onPlanChange && (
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
                  onClick={() => {
                    onPlanChange(null);
                    setShowFilter(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700 flex items-center justify-between"
                >
                  All Plans
                  {!selectedPlan && <Check className="h-4 w-4 text-black dark:text-white" />}
                </button>
                {availablePlans.map((plan) => (
                  <button
                    key={plan}
                    onClick={() => {
                      onPlanChange(plan);
                      setShowFilter(false);
                    }}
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
      )}
    </div>
  );
};

export default SearchBar;