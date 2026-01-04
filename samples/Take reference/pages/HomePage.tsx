
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative bg-academic-ivory py-24 md:py-32 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-academic-gold font-medium tracking-widest uppercase text-xs mb-4 block">Est. Professionalism</span>
            <h1 className="text-5xl md:text-6xl font-bold text-academic-navy leading-tight serif mb-6">
              Distinguished Digital Identity for the Modern Scholar.
            </h1>
            <p className="text-xl text-academic-grey leading-relaxed mb-10 max-w-lg">
              We create professional academic portfolios that mirror your scholarly dedication, prestige, and lifetime of research.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button label="Request a Consultation" to="/consultation" variant="primary" />
              <Button label="View Sample Structure" to="/approach" variant="outline" />
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <img 
                src="https://picsum.photos/id/119/800/600" 
                alt="Academic workspace" 
                className="rounded-sm shadow-xl grayscale-[40%] contrast-125"
              />
              <div className="absolute -bottom-6 -left-6 bg-academic-navy p-8 text-white hidden lg:block shadow-lg">
                <p className="text-2xl font-bold serif italic">"Scholarly presence is not an option; it is a legacy."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Why an Academic Portfolio?" 
            subtitle="In the modern scholarly landscape, your personal website is more than just a resume—it is your permanent institutional address in the global intellectual community."
            centered
          />
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 border-l-2 border-academic-gold bg-slate-50">
              <h3 className="text-xl font-bold serif mb-4">Scholarly Visibility</h3>
              <p className="text-academic-grey leading-relaxed text-sm">
                Ensure your research, publications, and contributions are discoverable by peers, journalists, and potential collaborators without the noise of commercial platforms.
              </p>
            </div>
            <div className="p-8 border-l-2 border-academic-gold bg-slate-50">
              <h3 className="text-xl font-bold serif mb-4">Controlled Credibility</h3>
              <p className="text-academic-grey leading-relaxed text-sm">
                Take full ownership of your narrative. Present your achievements in a dignified, scholarly manner that aligns with institutional standards of excellence.
              </p>
            </div>
            <div className="p-8 border-l-2 border-academic-gold bg-slate-50">
              <h3 className="text-xl font-bold serif mb-4">Long-term Identity</h3>
              <p className="text-academic-grey leading-relaxed text-sm">
                Your career spans institutions. A personal academic website ensures your professional identity remains consistent and permanent throughout your life's work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 bg-academic-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Who We Support" 
            subtitle="We partner with established and emerging academic leaders who value excellence over convenience."
            centered
          />
          <div className="flex flex-wrap justify-center gap-4">
            {['Professors', 'Senior Researchers', 'Educators', 'Institutional Leaders', 'Visiting Faculty', 'Academic Consultants'].map((tag) => (
              <span key={tag} className="px-6 py-3 bg-white border border-slate-200 text-academic-navy text-sm font-medium shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
