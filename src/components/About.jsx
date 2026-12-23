// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import profilePic from '../assets/me.jpeg'; // Your photo path

const About = () => {
  return (
      <section className="about-section py-5" id="about">
      <div className="container">
        <motion.div
          className="row align-items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {/* Photo with circle shape and fade in/out */}
          <motion.div
            className="col-md-4 text-center mb-4 mb-md-0"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <img
              src={profilePic}
              alt="Amir Kamel Kamal Ghabrial"
              className="shadow"
              style={{
                width: '250px',
                height: '250px',
                borderRadius: '50%',
                objectFit: 'cover',
                display: 'inline-block'
              }}
            />
          </motion.div>

          {/* About me paragraphs */}
          <motion.div
            className="col-md-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="fw-bold mb-3">About Me</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              I'm <strong>Amir Kamel Kamal Ghabrial</strong>, a Software Engineer who builds business systems, modern web applications and AI-powered products. I enjoy understanding how a business works and turning its rules and cycles into clear, reliable software.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              At <strong>Global Brands Group</strong> I develop custom Odoo modules, from customer success and travel requests to CRM, projects and accounting. At <strong>Singularity</strong> I work as a full-stack developer on NOVA Creative Suite, a live AI platform for images, video, audio and 3D.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              I hold a degree in Mechatronics Engineering from Tanta University (2023), spent a semester at the University of Bradford in the UK on an Erasmus+ scholarship, and completed the Full-Stack Web Development program at the Information Technology Institute (ITI).
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
