import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFreightQuotes, QuotationFilters } from '../api';
import { FreightQuote } from '../types';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import PageHeader from './common/PageHeader';
import DatePicker from './common/DatePicker';

const INCOTERMS = ['FOB', 'EXW', 'DTD', 'DDP', 'DDU'] as const;

export default function Quotations() {
  const [quotes, setQuotes] = useState<FreightQuote[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalQuotes, setTotalQuotes] = useState(0);
  const [filters, setFilters] = useState<QuotationFilters>({
    origin: '',
    destination: '',
    readyDate: '',
    incoterms: undefined,
    isStackable: undefined,
    isHazardous: undefined,
    createdAt: ''
  });
  const quotesPerPage = 50; // Increase to show more results
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuotes();
  }, [filters, currentPage]);

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      // Prepare filters for API - only include non-empty values
      const activeFilters: QuotationFilters = {};
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '' && value !== null) {
          // For date filters, ensure we're sending the exact date
          if (key === 'createdAt' || key === 'readyDate') {
            activeFilters[key as keyof QuotationFilters] = value as string;
          } else {
            activeFilters[key as keyof QuotationFilters] = value;
          }
        }
      });
      
      // Add pagination parameters
      const filtersWithPagination = {
        ...activeFilters,
        page: currentPage,
        limit: quotesPerPage
      };
      
      const data = await getFreightQuotes(filtersWithPagination);
      setQuotes(data);
      
      // If we got fewer results than the page size, we've reached the end
      if (data.length < quotesPerPage) {
        setTotalQuotes((currentPage - 1) * quotesPerPage + data.length);
      } else {
        // Estimate total based on current page (this could be improved with API response metadata)
        setTotalQuotes(currentPage * quotesPerPage + 1);
      }
    } catch (error) {
      console.error('Error fetching quotes:', error);
      toast.error('Failed to load quotations');
      setQuotes([]);
      setTotalQuotes(0);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof QuotationFilters, value: string | boolean | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  const clearFilters = () => {
    setFilters({
      origin: '',
      destination: '',
      readyDate: '',
      incoterms: undefined,
      isStackable: undefined,
      isHazardous: undefined,
      createdAt: ''
    });
    setCurrentPage(1);
  };

  // Calculate pagination info
  const totalPages = Math.max(1, Math.ceil(totalQuotes / quotesPerPage));
  const startIndex = (currentPage - 1) * quotesPerPage + 1;
  const endIndex = Math.min(currentPage * quotesPerPage, totalQuotes);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="p-8 bg-gray-100 dark:bg-dark-900 min-h-screen">
      <PageHeader title="Quotations" />

      <div className="bg-white dark:bg-dark-800 p-4 rounded-lg mb-6">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            placeholder="Origin"
            value={filters.origin}
            onChange={(e) => handleFilterChange('origin', e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm"
          />
          <input
            type="text"
            placeholder="Destination"
            value={filters.destination}
            onChange={(e) => handleFilterChange('destination', e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm"
          />
          <select
            value={filters.incoterms || ''}
            onChange={(e) => handleFilterChange('incoterms', e.target.value || undefined)}
            className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="">Select Incoterms</option>
            {INCOTERMS.map(term => (
              <option key={term} value={term}>{term}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <DatePicker
            label="Ready Date"
            value={filters.readyDate || ''}
            onChange={(value) => handleFilterChange('readyDate', value)}
          />
          <DatePicker
            label="Created Date"
            value={filters.createdAt || ''}
            onChange={(value) => handleFilterChange('createdAt', value)}
          />
          <select
            value={filters.isStackable === undefined ? '' : filters.isStackable.toString()}
            onChange={(e) => handleFilterChange('isStackable', e.target.value === '' ? undefined : e.target.value === 'true')}
            className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="">Stackable</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
          <select
            value={filters.isHazardous === undefined ? '' : filters.isHazardous.toString()}
            onChange={(e) => handleFilterChange('isHazardous', e.target.value === '' ? undefined : e.target.value === 'true')}
            className="px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="">Hazardous</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button
            onClick={clearFilters}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 dark:text-white bg-gray-100 dark:bg-dark-700 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-600"
          >
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-dark-700">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-700">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Number</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Shipping Mode</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">INCO Terms</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">From</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">To</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Ready Date</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-dark-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-dark-700">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-dark-300">
                    Loading...
                  </td>
                </tr>
              ) : quotes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-dark-300">
                    No quotations available
                  </td>
                </tr>
              ) : (
                quotes.map((quote, index) => (
                  <tr key={quote.identifier} className={index % 2 === 0 ? 'bg-gray-50 dark:bg-dark-900' : 'bg-white dark:bg-dark-800'}>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">
                      {startIndex + index}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">{quote.cargoType}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">FOB</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">Jordan</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">Norway</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-200">
                      {format(new Date(quote.createdAt), 'dd/MM/yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => navigate(`/quotations/${quote.identifier}`)}
                        className="text-gray-400 hover:text-gray-600 dark:text-dark-400 dark:hover:text-dark-200"
                      >
                        More Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-dark-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-dark-300">
              {quotes.length > 0 ? (
                `Showing ${startIndex} to ${endIndex} of ${totalQuotes} results`
              ) : (
                'No results found'
              )}
            </div>
            <div className="flex gap-1">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1 text-gray-400 hover:text-gray-600 dark:text-dark-400 dark:hover:text-dark-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="px-3 py-1 text-sm text-gray-600 dark:text-dark-200">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1 text-gray-400 hover:text-gray-600 dark:text-dark-400 dark:hover:text-dark-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}