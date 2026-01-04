
import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const ConsultationPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-32 max-w-lg mx-auto px-6 text-center">
        <div className="w-20 h-20 bg-academic-navy text-white flex items-center justify-center rounded-full mx-auto mb-8">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold serif mb-4">Request Received</h2>
        <p className="text-academic-grey leading-relaxed mb-10">
          Thank you for your interest in ScholarsProfile. We respect your time and academic standing. A representative will reach out to you within two business days to arrange a brief preliminary consultation.
        </p>
        <Button label="Return to Home" to="/" variant="outline" />
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <SectionTitle 
            title="Request a Consultation" 
            subtitle="Begin the journey toward a dignified academic identity. We treat every inquiry with the utmost privacy and professional respect."
          />
          
          <div className="mt-12 space-y-10">
            <div>
              <h4 className="text-lg font-bold serif mb-3">Direct Correspondence</h4>
              <p className="text-academic-grey mb-2">For formal inquiries and partnership proposals:</p>
              <a href="mailto:contact@scholarsprofile.in" className="text-academic-navy font-medium hover:text-academic-gold underline decoration-academic-gold/30 underline-offset-4">
                contact@scholarsprofile.in
              </a>
            </div>

            <div>
              <h4 className="text-lg font-bold serif mb-3">Instant Connection</h4>
              <p className="text-academic-grey mb-4">You may reach out via WhatsApp for immediate brief queries:</p>
              <button className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 hover:bg-[#128C7E] transition-colors font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </button>
            </div>

            <div className="p-6 bg-academic-ivory border-l-4 border-academic-gold">
              <p className="text-xs text-academic-grey leading-relaxed">
                "We prioritize the privacy of your data. Your information will never be shared with third-party vendors or marketing agencies."
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-academic-gold/5 -mr-16 -mt-16 rounded-full"></div>
          
          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-academic-navy">Full Name</label>
                <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-academic-gold focus:outline-none text-sm" placeholder="e.g. Dr. Arthur Miller" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-academic-navy">Email Address</label>
                <input required type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-academic-gold focus:outline-none text-sm" placeholder="institutional@email.edu" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-academic-navy">Current Designation</label>
                <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-academic-gold focus:outline-none text-sm" placeholder="e.g. Senior Professor" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-academic-navy">Institution / Organization</label>
                <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-academic-gold focus:outline-none text-sm" placeholder="e.g. University of Scholars" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-academic-navy">Areas of Interest (Optional)</label>
              <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-academic-gold focus:outline-none text-sm h-32" placeholder="Tell us briefly about your primary academic goals..."></textarea>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full bg-academic-navy text-white py-4 font-bold text-sm uppercase tracking-[0.2em] hover:bg-slate-800 transition-colors">
                Request Private Consultation
              </button>
              <p className="text-[10px] text-center text-academic-grey mt-4">
                By submitting, you agree to our professional engagement standards.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;
