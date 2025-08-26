import React from 'react';
import { Partner } from '../types';
import { format } from 'date-fns';
import { useTheme } from '../context/ThemeContext';
import logo from '/Transmena_Logo.png';
import logoWhite from '/Transmena_Logo_1.png';

interface CertificateProps {
  partner: Partner;
}

const Certificate: React.FC<CertificateProps> = ({ partner }) => {
  const { theme } = useTheme();

  return (
    <div id="certificate" className="bg-white p-8 max-w-4xl mx-auto relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 w-[600px] h-[600px]">
          <div className="absolute transform rotate-[30deg] bg-black w-[800px] h-16 -left-40 top-32 opacity-20" />
          <div className="absolute transform rotate-[30deg] bg-[#3B82F6] w-[800px] h-12 -left-40 top-40 opacity-20" />
        </div>
        <div className="absolute right-0 bottom-0 w-[600px] h-[600px]">
          <div className="absolute transform rotate-[30deg] bg-black w-[800px] h-16 -right-40 bottom-32 opacity-20" />
          <div className="absolute transform rotate-[30deg] bg-[#3B82F6] w-[800px] h-12 -right-40 bottom-40 opacity-20" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 py-12">
        <div className="text-center">
          <p className="text-black text-lg tracking-[0.3em] border-b-2 border-black inline-block px-8 pb-2">
            TRANSMENA MEMBER SINCE: {format(new Date(partner.createdAt), 'dd.MM.yyyy')}
          </p>
        </div>

        <div className="text-center mt-12 mb-16">
          <img 
            src={theme === 'dark' ? logoWhite : logo}
            alt="TransMENA"
            className="h-16 mx-auto mb-12"
          />
          <h1 className="text-6xl font-bold text-black tracking-[0.2em] mb-4">MEMBERSHIP</h1>
          <h2 className="text-4xl tracking-[0.5em] text-black">CERTIFICATE</h2>
        </div>

        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-xl text-black mb-6">This certificate is awarded to</p>
          <h3 className="text-3xl font-bold text-black mb-8">{partner.companyName}</h3>
          <p className="text-lg text-black mb-4">
            who have successfully completed the requisite conditions for
          </p>
          <p className="text-2xl font-bold text-black mb-8">
            MEMBERSHIP IN TRANSMENA NETWORK
          </p>
          <p className="text-lg text-black">
            This certificate is valid until {partner.activeUntil ? format(new Date(partner.activeUntil), 'dd MMMM yyyy') : 'N/A'}
          </p>
        </div>

        <div className="flex justify-between items-end px-20 mt-20">
          <div className="text-center">
            <div className="w-48 flex flex-col items-center">
              <div className="text-4xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>Anwar</div>
              <div className="w-full border-b-2 border-black" />
            </div>
            <p className="font-bold text-black mt-4">Anwar Haj Mohammad</p>
            <p className="text-sm text-black">CHAIRMAN</p>
          </div>

          <div className="w-32 h-32 flex items-center justify-center">
            <div className="w-full h-full rounded-full border-4 border-[#3B82F6] flex items-center justify-center bg-black">
              <img 
                src={theme === 'dark' ? logoWhite : logo}
                alt="Seal"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>

          <div className="text-center">
            <div className="w-48 flex flex-col items-center">
              <div className="text-4xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>Ahmad</div>
              <div className="w-full border-b-2 border-black" />
            </div>
            <p className="font-bold text-black mt-4">Ahmad Haj Mohammad</p>
            <p className="text-sm text-black">CHIEF EXECUTIVE OFFICER</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;