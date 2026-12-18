import React from 'react';
import {
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt
} from 'react-icons/fa';

import {
  SiDjango,
  SiFastapi,
  SiSqlite,
  SiOpencv,
  SiMqtt,
  SiJira,
  SiNotion
} from 'react-icons/si';

import {
  MdMemory
} from 'react-icons/md';

import {
  TbApi,
  TbDeviceDesktopCode
} from 'react-icons/tb';

import {
  GiGears
} from 'react-icons/gi';


const groups = [
  { name: "Programming Languages", items: [
    [FaPython, "Python", "Backend development, GUI applications, automation and computer vision"],
    [MdMemory, "Structured Text", "CODESYS PLC programming and industrial automation"],
    [FaJs, "JavaScript", "Web application and frontend development"]
  ] },
  { name: "Frontend & GUI", items: [
    [FaReact, "React", "Frontend development for dashboards and web applications"],
    [TbDeviceDesktopCode, "Tkinter", "Python desktop GUI development"],
    [GiGears, "CODESYS HMI / WebVisu", "Industrial monitoring and control interfaces"],
    [FaHtml5, "HTML", "Web interface structure"],
    [FaCss3Alt, "CSS", "Responsive layouts and interface styling"]
  ] },
  { name: "Backend & APIs", items: [
    [SiFastapi, "FastAPI", "Python REST API development"],
    [SiDjango, "Django", "Backend development and database integration"],
    [TbApi, "REST API", "Communication between frontend, backend and external systems"],
    [SiMqtt, "MQTT", "Real-time messaging and system integration"]
  ] },
  { name: "Industrial Automation", items: [
    [GiGears, "CODESYS / PLC", "Automation logic, monitoring and device control"],
    [MdMemory, "Modbus RTU", "Industrial device and I/O communication"]
  ] },
  { name: "Computer Vision", items: [
    [SiOpencv, "YOLO / OpenCV", "Object detection, people counting and camera processing"]
  ] },
  { name: "Database & Tools", items: [
    [SiSqlite, "SQLite / SQL", "Application data, alarms and historical data storage"],
    [FaGitAlt, "Git / GitHub", "Source control and project version management"],
    [SiJira, "Jira", "Task tracking, bug tracking and project management"],
    [SiNotion, "Notion", "Technical documentation and project planning"]
  ] }
];

export default function Skills() {
  return (
    <section id="skills" className="section shell">
      <div className="section-heading"><h2>Technical skills</h2><p>Technologies used across application development, automation and system integration.</p></div>
      <div className="skills-grid">
        {groups.map(group => (
          <article className="panel skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <ul className="skill-list">
              {group.items.map(([Icon, name, description]) => <li key={name}><span className="skill-icon"><Icon aria-hidden="true" /></span><div><h4>{name}</h4><p>{description}</p></div></li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
