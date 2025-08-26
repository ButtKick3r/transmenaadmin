import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFreightQuoteDetails } from '../api';
import { FreightQuoteDetails } from '../types';
import { ArrowLeft, Package, Truck, Calendar, MapPin, User, Mail, Phone, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

export default function QuotationDetails() {
  const [quote, setQuote] = useState<FreightQuoteDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    fetchQuoteDetails(id);
  }, [id]);

  const fetchQuoteDetails = async (quoteId: string) => {
    try {
      const data = await getFreightQuoteDetails(quoteId);
      setQuote(data);
    } catch (error) {
      console.error('Error fetching quote details:', error);
      toast.error('Failed to load quote details');
      navigate('/quotations');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  if (!quote) {
    return <div className="p-8">Quote not found</div>;
  }

  return (
    <div className="p-8 bg-gray-100 dark:bg-dark-900 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/quotations')}
            className="flex items-center text-gray-600 dark:text-dark-200 hover:text-gray-900 dark:hover:text-dark-100"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </button>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Quotation #{quote.identifier.slice(0, 8)}
          </h1>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Shipment Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">Cargo Type: {quote.cargoType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">Transport Mode: {quote.transportMode}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">
                Ready Date: {format(new Date(quote.readyDate), 'dd/MM/yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">
                Route: {quote.origin} → {quote.destination}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Cargo Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-dark-200">
                Dimensions: {quote.length}x{quote.width}x{quote.height} {quote.units}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-dark-200">Weight: {quote.weight} {quote.units}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-dark-200">
                Packaging Type: {quote.packagingType || 'Not specified'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-dark-200">
                Container Type: {quote.containerType || 'Not specified'}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Partner Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">{quote.partner.companyName || 'Not specified'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">{quote.partner.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">{quote.partner.phoneNumber || 'Not specified'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              <span className="text-gray-600 dark:text-dark-200">{quote.partner.webpage || 'Not specified'}</span>
            </div>
          </div>
        </div>

        {quote.specialInstructions && (
          <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
            <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Special Instructions</h2>
            <p className="text-gray-600 dark:text-dark-200">{quote.specialInstructions}</p>
          </div>
        )}
      </div>
    </div>
  );
}