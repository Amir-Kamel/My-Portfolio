// src/components/Skills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import skillGroups from '../data/skills';

const Skills = ({ darkMode }) => {
  return (
    <section className="skills-section py-5" id="skills">
      <div className="container">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="fw-bold">Skills</h2>
        </motion.div>

        <div className="row">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              className="col-md-6 col-lg-4 mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className={`card h-100 shadow-sm ${darkMode ? 'card-dark' : 'card-light'}`}>
                <div className="card-body">
                  <h5 className="card-title fw-bold">{group.title}</h5>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    {group.items.map((item) => (
                      <span key={item} className="skill-chip">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
