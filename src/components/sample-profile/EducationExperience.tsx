import React from 'react';
import { motion } from 'framer-motion';

const EducationExperience: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  };
  const edu = [
    { degree: "Ph.D., Social Psychology", inst: "University of Delhi", year: "2017–2021", desc: "Social Media Use, Loneliness, and Depression among Urban Indian Youth: A Mixed-Methods Study." },
    { degree: "M.A., Psychology (Clinical & Counseling)", inst: "TISS, Mumbai", year: "2015–2017", desc: "Stigma and Help-Seeking Attitudes toward Counseling among College Students." },
    { degree: "B.A. (Hons.), Psychology", inst: "Lady Shri Ram College, DU", year: "2012–2015", desc: "Graduated with First Division." }
  ];

  const exp = [
    { role: "Assistant Professor", org: "Dept. of Psychology, University of Delhi", period: "Jul 2022 – Present", details: "Teaching social psychology, research methods; supervising 1 Ph.D. and 6 M.A. students." },
    { role: "Research Associate", org: "Centre for Mental Health Policy, New Delhi", period: "Jul 2021 – Jun 2022", details: "Led projects on adolescent mental health and digital well-being." },
    { role: "Junior Research Fellow (UGC)", org: "Social Determinants of Mental Health Project", period: "2017 – 2021", details: "Conducted surveys, interviews, and focus groups across Indian cities." }
  ];

  return (
    <section className="py-24 bg-slate-800/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={container}
          >
            <h3 className="text-2xl font-bold text-white mb-10 border-b border-slate-700 pb-4">Education</h3>
            <div className="space-y-10">
              {edu.map((eduItem, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariant}
                  className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-teal-500 before:rounded-full after:content-[''] after:absolute after:left-0.75 after:top-6 after:-bottom-10 after:w-0.5 after:bg-slate-700 last:after:hidden"
                >
                  <h4 className="text-lg font-bold text-white">{eduItem.degree}</h4>
                  <p className="text-teal-400 font-medium text-sm">{eduItem.inst} | {eduItem.year}</p>
                  <p className="text-slate-400 mt-2 text-sm italic">{eduItem.desc}</p>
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
            <h3 className="text-2xl font-bold text-white mb-10 border-b border-slate-700 pb-4">Academic Positions</h3>
            <div className="space-y-10">
              {exp.map((expItem, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariant}
                  className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-teal-500 before:rounded-full after:content-[''] after:absolute after:left-0.75 after:top-6 after:-bottom-10 after:w-0.5 after:bg-slate-700 last:after:hidden"
                >
                  <h4 className="text-lg font-bold text-white">{expItem.role}</h4>
                  <p className="text-teal-400 font-medium text-sm">{expItem.org} | {expItem.period}</p>
                  <p className="text-slate-400 mt-2 text-sm">{expItem.details}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationExperience;