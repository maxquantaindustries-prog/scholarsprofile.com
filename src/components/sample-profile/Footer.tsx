import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 py-10 border-t border-slate-800">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm tracking-widest uppercase font-bold">&copy; {currentYear} Dr. Ananya Rao. All Rights Reserved.</p>
        <p className="text-slate-600 text-xs mt-4">Assistant Professor, Department of Psychology, University of Delhi.</p>
      </div>
    </footer>
  );
};

export default Footer;