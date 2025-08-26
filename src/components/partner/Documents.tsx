import React from 'react';
import { Download } from 'lucide-react';

interface DocumentsProps {
  logo: string | null;
  companyCertificate: string | null;
  professionalLicense: string | null;
  onDownload: (type: 'logo' | 'companyCertificate' | 'professionalLicense', fileName: string) => void;
}

const Documents: React.FC<DocumentsProps> = ({ 
  logo, 
  companyCertificate, 
  professionalLicense, 
  onDownload 
}) => {
  const isValidUrl = (url: string | null) => {
    if (!url) return false;
    return url.toLowerCase().startsWith('http://') || url.toLowerCase().startsWith('https://');
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Documents</h2>
      <div className="grid grid-cols-3 gap-4">
        {logo && (
          <div className="bg-gray-100 dark:bg-dark-700 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-900 dark:text-dark-200">Logo.png</span>
              <span className="text-sm text-gray-500 dark:text-dark-300">1.5 MB</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onDownload('logo', 'logo.png')}
                disabled={!isValidUrl(logo)}
                className={`p-2 rounded-md ${
                  isValidUrl(logo)
                    ? 'bg-gray-200 dark:bg-dark-600 hover:bg-gray-300 dark:hover:bg-dark-500 cursor-pointer'
                    : 'bg-gray-300 dark:bg-dark-800 cursor-not-allowed opacity-50'
                }`}
                title={!isValidUrl(logo) ? "Invalid URL format" : "Download logo"}
              >
                <Download className={`h-4 w-4 ${
                  isValidUrl(logo)
                    ? 'text-gray-600 dark:text-dark-200'
                    : 'text-gray-400 dark:text-dark-400'
                }`} />
              </button>
            </div>
          </div>
        )}
        {companyCertificate && (
          <div className="bg-gray-100 dark:bg-dark-700 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-900 dark:text-dark-200">Certificate.png</span>
              <span className="text-sm text-gray-500 dark:text-dark-300">1.5 MB</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onDownload('companyCertificate', 'certificate.png')}
                disabled={!isValidUrl(companyCertificate)}
                className={`p-2 rounded-md ${
                  isValidUrl(companyCertificate)
                    ? 'bg-gray-200 dark:bg-dark-600 hover:bg-gray-300 dark:hover:bg-dark-500 cursor-pointer'
                    : 'bg-gray-300 dark:bg-dark-800 cursor-not-allowed opacity-50'
                }`}
                title={!isValidUrl(companyCertificate) ? "Invalid URL format" : "Download certificate"}
              >
                <Download className={`h-4 w-4 ${
                  isValidUrl(companyCertificate)
                    ? 'text-gray-600 dark:text-dark-200'
                    : 'text-gray-400 dark:text-dark-400'
                }`} />
              </button>
            </div>
          </div>
        )}
        {professionalLicense && (
          <div className="bg-gray-100 dark:bg-dark-700 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-900 dark:text-dark-200">License.png</span>
              <span className="text-sm text-gray-500 dark:text-dark-300">1.5 MB</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onDownload('professionalLicense', 'license.png')}
                disabled={!isValidUrl(professionalLicense)}
                className={`p-2 rounded-md ${
                  isValidUrl(professionalLicense)
                    ? 'bg-gray-200 dark:bg-dark-600 hover:bg-gray-300 dark:hover:bg-dark-500 cursor-pointer'
                    : 'bg-gray-300 dark:bg-dark-800 cursor-not-allowed opacity-50'
                }`}
                title={!isValidUrl(professionalLicense) ? "Invalid URL format" : "Download license"}
              >
                <Download className={`h-4 w-4 ${
                  isValidUrl(professionalLicense)
                    ? 'text-gray-600 dark:text-dark-200'
                    : 'text-gray-400 dark:text-dark-400'
                }`} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;