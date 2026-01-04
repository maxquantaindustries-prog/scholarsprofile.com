
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const PlansPage: React.FC = () => {
  const plans = [
    {
      title: "Scholarly Presence",
      range: "Consultation-Based Pricing",
      desc: "For individual professors and researchers seeking a primary digital home.",
      features: [
        "Personalized Scholarly Narrative",
        "Categorized Publications List",
        "Conference & Workshop Archive",
        "Pedagogy & Teaching Overview",
        "Mobile-Optimized Design",
        "Annual Maintenance Support"
      ]
    },
    {
      title: "Distinguished Leader",
      range: "Bespoke Quotation",
      desc: "Comprehensive digital ecosystem for Deans, Directors, and Institutional Chairs.",
      features: [
        "Advanced Institutional Portfolios",
        "Research Lab / Group Sections",
        "Strategic Vision Statements",
        "Media & Speaking Engagement Log",
        "Personal Assistant Integration",
        "Priority Support Channels"
      ]
    },
    {
      title: "Academic Consultant",
      range: "Custom Engagement",
      desc: "Tailored for senior educators providing specialized consulting and advisory roles.",
      features: [
        "Client Case Studies & Projects",
        "Advisory Board Experience",
        "Dynamic Booking Integration",
        "Whitepaper / Opinion Archive",
        "Professional Network Links",
        "Quarterly Content Updates"
      ]
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          title="Plans & Engagement Model" 
          subtitle="We believe in fair value and professional commitment. Our pricing is reflective of the personalized attention and quality of execution we provide."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {plans.map((plan, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-10 flex flex-col h-full shadow-sm">
              <div className="flex-grow">
                <h3 className="text-2xl font-bold serif text-academic-navy mb-2">{plan.title}</h3>
                <p className="text-academic-gold text-sm font-medium uppercase tracking-wider mb-6">{plan.range}</p>
                <p className="text-academic-grey text-sm mb-8 leading-relaxed">{plan.desc}</p>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-academic-navy">
                      <svg className="w-4 h-4 text-academic-gold shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-6 border-t border-slate-50 space-y-3">
                <Button label="Discuss This Plan" to="/consultation" variant="primary" className="w-full text-center" />
                <Button label="Request Details" to="/consultation" variant="outline" className="w-full text-center" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-slate-50 p-10 md:p-16 text-center border border-slate-100">
          <h4 className="text-2xl font-bold serif mb-4">Limited Availability</h4>
          <p className="text-academic-grey max-w-2xl mx-auto leading-relaxed mb-8">
            To maintain the highest standards of dignity and personalization, we only accept a limited number of clients each quarter. This ensures that every academic identity we build receives our full creative and professional attention.
          </p>
          <Button label="Reserve a Consultation Slot" to="/consultation" variant="secondary" />
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
