import { TrendingUp, ArrowRight } from 'lucide-react';
import erasmusLogo from '../logo/Erasmus+_Logo.svg';
import federLogo from '../logo/FEDER.png';
import lifeLogo from '../logo/LIFE.png';
import fdfLogo from '../logo/FDF.png';
import horizonLogo from '../logo/HORIZON.png';
import macifLogo from '../logo/MACIF.png';
import bnpLogo from '../logo/BNP.png';
import flogo from '../logo/F.png';

export default function Urgency() {
  const openCalendly = () => {
    window.open('https://calendly.com/vhaddad-public-partner/30min', '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl p-12 border-2 border-blue-100 hover:border-blue-300 transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
                <TrendingUp className="w-12 h-12 text-white" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Les opportunités ne vont pas attendre .....et vous non plus !
              </h2>
            </div>

            <div className="flex-shrink-0">
              <button
                onClick={openCalendly}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                Je découvre mes financements
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { logo: erasmusLogo },
            { logo: federLogo },
            { logo: lifeLogo },
            { logo: fdfLogo },
            { logo: horizonLogo },
            { logo: macifLogo },
            { logo: bnpLogo },
            { logo: flogo },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-16 flex items-center justify-center">
                <img 
                  src={item.logo} 
                  className="max-h-16 max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
