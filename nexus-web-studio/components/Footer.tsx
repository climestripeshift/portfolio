
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 border-t border-white/5 bg-black/20">
      <div className="container mx-auto px-6 text-center">
        <div className="text-2xl font-bold font-heading tracking-tighter mb-6">
          NEXUS<span className="text-purple-500">.</span>
        </div>
        <p className="text-gray-500 text-sm font-medium tracking-wide">
          &copy; {new Date().getFullYear()} ClimStripe Shift Pvt Ltd. All rights reserved.
        </p>
        <div className="mt-8 flex justify-center items-center gap-2 text-[10px] text-gray-700 uppercase tracking-[0.3em] font-black">
          Built with AI <span className="w-1 h-1 rounded-full bg-purple-500"></span> Delivered at Light Speed
        </div>
      </div>
    </footer>
  );
};

export default Footer;
