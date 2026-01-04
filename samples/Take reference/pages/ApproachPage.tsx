
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const ApproachPage: React.FC = () => {
  const portfolioSections = [
    { title: 'The Profile (About)', desc: 'A nuanced professional biography reflecting your academic journey and philosophical outlook.' },
    { title: 'Pedagogy (Teaching)', desc: 'Detailed accounts of courses taught, mentorship philosophy, and curriculum development.' },
    { title: 'Intellectual Output', desc: 'A categorized repository of books, journals, papers, and ongoing research projects.' },
    { title: 'Global Presence', desc: 'Documentation of conferences, guest lectures, workshops, and international collaborations.' },
    { title: 'Accolades', desc: 'A dignified display of awards, fellowships, and recognized achievements.' },
    { title: 'Professional Engagement', desc: 'Secure contact channels for academic inquiries and consultation requests.' }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          title="Our Professional Approach" 
          subtitle="We are not a tech agency or a freelance marketplace. We are identity partners who understand the weight of academic reputation."
        />
        
        <div className="grid md:grid-cols-2 gap-16 items-start mb-24">
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="shrink-0 w-12 h-12 bg-academic-navy text-white flex items-center justify-center font-bold serif text-xl">1</div>
              <div>
                <h4 className="text-xl font-bold serif mb-2">Consultation First</h4>
                <p className="text-academic-grey leading-relaxed">
                  We begin with a dialogue. Every scholar has a unique voice and a specific audience. We listen to your career objectives before suggesting a structure.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="shrink-0 w-12 h-12 bg-academic-navy text-white flex items-center justify-center font-bold serif text-xl">2</div>
              <div>
                <h4 className="text-xl font-bold serif mb-2">Personalized Curation</h4>
                <p className="text-academic-grey leading-relaxed">
                  We do not use standard commercial templates. Your website is built from the ground up to reflect your discipline—whether it's the rigor of Sciences or the depth of Humanities.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="shrink-0 w-12 h-12 bg-academic-navy text-white flex items-center justify-center font-bold serif text-xl">3</div>
              <div>
                <h4 className="text-xl font-bold serif mb-2">Lifetime Preservation</h4>
                <p className="text-academic-grey leading-relaxed">
                  Academic work is long-term. Our engagement includes periodic updates and technical stewardship, ensuring your profile remains current and secure.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 border border-slate-200 shadow-sm">
            <h4 className="text-xl font-bold serif mb-6 border-b border-slate-100 pb-4">Core Principles</h4>
            <ul className="space-y-4 text-academic-navy text-sm">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-academic-gold rounded-full"></span>
                Dignified and respectful presentation
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-academic-gold rounded-full"></span>
                Focus on readability and accessibility
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-academic-gold rounded-full"></span>
                Absence of technical jargon or sales clutter
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-academic-gold rounded-full"></span>
                Full content ownership by the scholar
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-academic-gold rounded-full"></span>
                Privacy-centric communication channels
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-academic-navy text-white p-12 md:p-20">
          <SectionTitle 
            title="Typical Portfolio Structure" 
            subtitle="While every site is customized, these sections form the bedrock of a robust scholarly presence."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {portfolioSections.map((sec, idx) => (
              <div key={idx} className="border border-white/10 p-6 hover:border-academic-gold transition-colors">
                <h5 className="text-lg font-bold serif mb-3 text-academic-gold">{sec.title}</h5>
                <p className="text-slate-300 text-sm leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm italic text-slate-400 mb-6">Each profile is manually crafted to reflect your specific academic discipline.</p>
            <Button label="Request Detailed Structure" to="/consultation" variant="secondary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApproachPage;
