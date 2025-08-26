import React from 'react';
import { Partner } from '../types';
import { format } from 'date-fns';
import logo from '/Transmena_Logo.png';
import logoWhite from '/Transmena_Logo_1.png';

interface InvoiceProps {
  partner: Partner;
}

const Invoice: React.FC<InvoiceProps> = ({ partner }) => {
  return (
    <div id="invoice" className="bg-white dark:bg-gray-800 p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">INVOICE</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">#{partner.identifier.slice(0, 8)}</p>
        </div>
        <div className="text-right">
          <img 
            src={document.documentElement.classList.contains('dark') ? logoWhite : logo} 
            alt="TransMENA" 
            className="h-12 mb-4" 
          />
          <p className="text-gray-600 dark:text-gray-400">Date: {format(new Date(), 'dd/MM/yyyy')}</p>
        </div>
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">From:</h2>
          <div className="text-gray-600 dark:text-gray-400">
            <p>TransMENA</p>
            <p>123 Business Street</p>
            <p>City, Country</p>
            <p>Email: info@transmena.com</p>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">To:</h2>
          <div className="text-gray-600 dark:text-gray-400">
            <p>{partner.companyName}</p>
            <p>{partner.email}</p>
            <p>{partner.phoneNumber}</p>
            {partner.branches[0] && (
              <>
                <p>{partner.branches[0].address}</p>
                <p>{partner.branches[0].city}, {partner.branches[0].country}</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Invoice Details */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-gray-900 dark:text-white">Description</th>
              <th className="text-right py-3 px-4 text-gray-900 dark:text-white">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <td className="py-4 px-4">
                <p className="font-medium text-gray-900 dark:text-white">{partner.membershipPlan} Membership Plan</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Period: {partner.activeFrom ? format(new Date(partner.activeFrom), 'dd/MM/yyyy') : 'N/A'} - 
                  {partner.activeUntil ? format(new Date(partner.activeUntil), 'dd/MM/yyyy') : 'N/A'}
                </p>
              </td>
              <td className="text-right py-4 px-4 text-gray-900 dark:text-white">$XXX.XX</td>
            </tr>
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-200 dark:border-gray-700">
              <td className="py-4 px-4 text-right font-semibold text-gray-900 dark:text-white">Total:</td>
              <td className="py-4 px-4 text-right font-semibold text-gray-900 dark:text-white">$XXX.XX</td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Terms and Notes */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Terms & Notes</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Payment is due within 30 days of invoice date. Please include invoice number on your payment.
        </p>
      </div>
    </div>
  );
};

export default Invoice;