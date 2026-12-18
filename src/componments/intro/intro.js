import React from 'react';
import bg from '../../assets/Silver.Wolf.1024.4730880.webp';
import resume from '../../assets/MokZhiZhuan(SoftwareDeveloper).pdf';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

const Intro = () => (
  <section id="intro" className="hero shell" tabIndex={-1}>
    <div className="hero-copy">
      <p className="eyebrow">Software application developer · Singapore</p>
      <h1>Mok Zhi Zhuan<span>.</span></h1>
      <h2>Backend-focused software development and AI engineering.</h2>
      <p className="hero-summary">I develop Python applications, backend services, web interfaces and industrial automation systems. Through personal engineering projects, I build document-grounded AI applications, agent workflows and reliable backend systems.</p>
      <div className="hero-tags"><span>Python</span><span>React</span><span>REST APIs</span><span>RAG &amp; agentic AI</span></div>
      <div className="hero-actions">
        <a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
        <a className="button secondary" href={resume} download="MokZhiZhuan_Resume.pdf"><FaDownload aria-hidden="true" /> Download résumé</a>
      </div>
      <div className="hero-socials">
        <a href="https://github.com/mokzhizhuan" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
        <a href="https://www.linkedin.com/in/mok-zhi-zhuan-a490b2163/" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
      </div>
    </div>
    <div className="hero-visual">
      <img src={bg} alt="Profile artwork" className="profile-art" />
    </div>
  </section>
);
export default Intro;
