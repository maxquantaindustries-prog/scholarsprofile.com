import React from 'react';
import { motion } from 'framer-motion';

const Publications: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };
  const papers = [
    {
      authors: "Rao, A., Menon, P.",
      title: "Social Media Fatigue and Depressive Symptoms among Indian College Students: The Mediating Role of Perceived Social Support",
      venue: "Journal of Social and Clinical Psychology, 2023",
      tag: "Featured Article"
    },
    {
      authors: "Rao, A.",
      title: "Gendered Experiences of Burnout among Early-Career IT Professionals in Bengaluru",
      venue: "Work & Stress, 2022",
      tag: "Top Paper"
    },
    {
      authors: "Rao, A., Sharma, K.",
      title: "Barriers to Help-Seeking for Mental Health among Urban Youth in India: A Mixed-Methods Study",
      venue: "Asian Journal of Psychiatry, 2021",
      tag: "Journal"
    },
    {
      authors: "Rao, A.",
      title: "Community-Based Peer Support Models for Adolescent Mental Health: Evidence from North India",
      venue: "International Journal of Social Psychiatry, 2020",
      tag: "Journal"
    }
  ];

  return (
    <section id="publications" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-white">Selected Publications</h2>
            <p className="text-slate-500 mt-2">A curated list of recent peer-reviewed research.</p>
          </div>
          <a href="https://scholar.google.com/citations?user=ananyarao" target="_blank" className="text-teal-400 hover:text-teal-300 font-bold border-b-2 border-teal-500/30 text-sm">View Full List on Google Scholar</a>
        </div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
          className="space-y-6"
        >
          {papers.map((paper, idx) => (
            <motion.div 
              key={idx} 
              variants={item}
              whileHover={{ scale: 1.02, x: 10 }}
              className="group bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 hover:border-teal-500/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors leading-snug mb-2 underline decoration-transparent group-hover:decoration-teal-500/30 underline-offset-4 decoration-2 cursor-pointer">
                    {paper.title}
                  </h4>
                  <p className="text-slate-300 text-sm mb-1">{paper.authors}</p>
                  <p className="text-slate-500 text-xs italic uppercase tracking-wider">{paper.venue}</p>
                </div>
                {paper.tag && (
                  <span className="shrink-0 px-3 py-1 bg-slate-900 text-teal-400 text-[10px] font-black uppercase rounded border border-slate-700">
                    {paper.tag}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Publications;