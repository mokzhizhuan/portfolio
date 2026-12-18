import React from 'react';
import { FaIndustry, FaVideo, FaDraftingCompass, FaGithub } from 'react-icons/fa';

const projects = [
  { name: "Industrial Analyzer Monitoring System", tools: ["CODESYS","MQTT","Modbus RTU","SQLite","HMI"], description: "Developed a 16-channel industrial analyzer monitoring system with real-time data processing, alarm handling, historical records, calibration, and local database storage.", Icon: FaIndustry },
  { name: "AI People Counting & Multi-Camera System", tools: ["Python","YOLO","OpenCV","React","FastAPI/Django"], description: "Developed a computer vision people-counting system for entry, exit, occupancy monitoring, and multi-camera support.", Icon: FaVideo },
  { name: "GreyForm PBU / BIM Robotic Marking System", tools: ["Python","IFC/BIM","Tkinter","ROS","FastAPI"], description: "Developed a Python application to process IFC/BIM geometry and generate marking coordinates for robotic workflows.", Icon: FaDraftingCompass }
];
const repositories = [
  ['E-Commerce Project', 'Shopme-Ecommerence'],
  ['Weather REST API', 'WeatherRestAPI'],
  ['FPS Game Project', 'CSCI356']
];

export default function Projects() {
  return (
    <section id="projects" className="section shell">
      <div className="section-heading"><h2>Selected projects</h2><p>Industrial software, computer vision and application development.</p></div>
      <div className="projects-grid">
        {projects.map(({name, tools, description, Icon}) => (
          <article className="panel project-card" key={name}>
            <span className="project-icon"><Icon aria-hidden="true" /></span>
            <h3>{name}</h3><p>{description}</p>
            <ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="panel repositories">
        <div><h3>More on GitHub</h3><p>Browse additional personal projects and source code.</p></div>
        <div className="repository-links">{repositories.map(([name, slug]) => <a key={slug} href={'https://github.com/mokzhizhuan/' + slug} target="_blank" rel="noreferrer">{name} ↗</a>)}
          <a className="github-link" href="https://github.com/mokzhizhuan" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> All repositories ↗</a></div>
      </div>
    </section>
  );
}
