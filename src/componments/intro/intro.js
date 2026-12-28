import React from 'react';
import bg from '../../assets/Silver.Wolf.1024.4730880.webp';
import resume from '../../assets/MokZhiZhuan(SoftwareDeveloper).pdf';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

const Intro = () => (
  <section id="intro" className="hero shell" tabIndex={-1}>
    <div className="hero-copy">
      <p className="eyebrow">Based in Singapore</p>
      <h1>Mok Zhi Zhuan<span>.</span></h1>
      <h2>Software Engineer | AI Applications &amp; Backend Development</h2>
      <p className="hero-summary">Software engineer with 4+ years of combined IT and software development experience, spanning Python backend engineering, full-stack application development and enterprise system integration. I also design and build independent software products, with a focus on AI application engineering, application architecture and cloud deployment.</p>
      <div className="hero-tags"><span>Python</span><span>Django</span><span>FastAPI</span><span>React</span><span>RAG</span><span>Agentic AI</span><span>Cloud SaaS</span></div>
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
