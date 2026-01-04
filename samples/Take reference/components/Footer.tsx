
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
        <div className="max-w-sm">
          <p className="text-sm text-academic-grey leading-relaxed">
            Preserving academic legacies through dignified professional digital identities for educators and researchers worldwide.
          </p>
        </div>
        
        <div className="flex flex-col md:items-end space-y-2">
          <a href="mailto:contact@scholarsprofile.in" className="text-sm font-medium text-academic-navy hover:text-academic-gold transition-colors">
            contact@scholarsprofile.in
          </a>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} ScholarsProfile. All rights reserved.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-100 flex justify-center space-x-6">
        <Link to="/approach" className="text-xs text-academic-grey hover:text-academic-navy">Our Approach</Link>
        <Link to="/plans" className="text-xs text-academic-grey hover:text-academic-navy">Plans & Engagement</Link>
        <Link to="/consultation" className="text-xs text-academic-grey hover:text-academic-navy">Privacy Policy</Link>
      </div>
    </footer>
  );
};

export default Footer;
