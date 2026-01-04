
import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionTitle: React.FC<Props> = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-academic-navy serif mb-4">{title}</h2>
      {subtitle && <p className="text-academic-grey max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
      <div className={`h-1 w-20 bg-academic-gold mt-6 ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionTitle;
