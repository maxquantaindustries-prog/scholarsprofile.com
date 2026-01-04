import React from 'react';
import { motion } from 'framer-motion';

const ResearchSummary: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  const grants = [
    {
      title: "Digital Well-Being and Resilience among Indian Adolescents",
      funder: "ICSSR Major Research Project",
      amount: "₹45 Lakhs",
      period: "2023–2026",
      role: "Principal Investigator"
    },
    {
      title: "School-Based Mental Health Interventions in Low-Income Urban Communities",
      funder: "UNICEF-supported project",
      amount: "Grant",
      period: "2021–2024",
      role: "Co-Investigator"
    }
  ];

  const awards = [
    { year: "2024", name: "University Teaching Excellence Award (Early Career)", org: "University of Delhi" },
    { year: "2020", name: "Best Paper Award", org: "National Conference on Youth Mental Health" },
    { year: "2018-21", name: "ICSSR Doctoral Fellowship", org: "ICSSR" }
  ];

  return (
    <section id="research" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={container}
          >
            <motion.h3 variants={itemVariant} className="text-2xl font-bold text-white mb-8">Grants & Sponsored Projects</motion.h3>
            <div className="space-y-6">
              {grants.map((grant, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariant}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="bg-slate-800 p-6 rounded-xl border-l-4 border-teal-500 shadow-xl"
                >
                  <h4 className="font-bold text-white mb-2">{grant.title}</h4>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>{grant.funder}</span>
                    <span className="text-teal-400 font-mono">{grant.amount}</span>
                  </div>
                  <div className="mt-2 text-xs text-slate-500 flex gap-4 uppercase tracking-tighter">
                    <span>{grant.period}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-300">{grant.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={container}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Awards & Honors</h3>
            <div className="grid grid-cols-1 gap-4">
              {awards.map((award, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariant}
                  whileHover={{ scale: 1.03, x: 5 }}
                  className="flex items-center gap-6 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors border border-slate-700/50"
                >
                  <div className="text-teal-400 font-mono text-lg font-bold w-12">{award.year}</div>
                  <div>
                    <div className="text-white font-medium">{award.name}</div>
                    <div className="text-slate-500 text-sm">{award.org}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResearchSummary;