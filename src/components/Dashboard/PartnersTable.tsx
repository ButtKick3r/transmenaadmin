import React from 'react';
import { Partner } from '../../types';
import TableHeader from './TableHeader';
import PartnerRow from './PartnerRow';
import Pagination from '../common/Pagination';

type PartnersTableProps = {
  partners: Partner[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const PartnersTable: React.FC<PartnersTableProps> = ({ 
  partners, 
  loading, 
  currentPage, 
  totalPages,
  onPageChange 
}) => {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-dark-700">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-700">
          <TableHeader />
          <tbody className="divide-y divide-gray-200 dark:divide-dark-700">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-dark-300">
                  Loading...
                </td>
              </tr>
            ) : partners.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-dark-300">
                  No partners found
                </td>
              </tr>
            ) : (
              partners.map((partner, index) => (
                <PartnerRow
                  key={partner.identifier}
                  partner={partner}
                  index={index}
                  currentPage={currentPage}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default PartnersTable;