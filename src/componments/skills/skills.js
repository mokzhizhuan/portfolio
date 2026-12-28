import React from 'react';
import { FaCode, FaServer, FaReact, FaBrain, FaDatabase, FaShieldAlt, FaDocker, FaChartLine, FaIndustry, FaTools } from 'react-icons/fa';

const groups = [
  { name: 'Programming Languages', Icon: FaCode, items: [
    ['Python', 'Backend services, automation and AI applications'],
    ['TypeScript / JavaScript', 'Typed React applications and web development'],
    ['Java / C++', 'Object-oriented application development'],
    ['SQL / Structured Text', 'Relational queries and PLC logic']
  ] },
  { name: 'Frontend', Icon: FaReact, items: [
    ['React.js', 'Application interfaces, dashboards and responsive UI'],
    ['HTML5 / CSS3', 'Web interface structure and styling'],
    ['Tkinter', 'Desktop GUI applications']
  ] },
  { name: 'Backend & API Development', Icon: FaServer, items: [
    ['Django / Django REST Framework', 'Database-backed APIs and application architecture'],
    ['FastAPI / REST APIs', 'Service development and system integration'],
    ['Celery / Server-Sent Events', 'Background processing and streaming responses']
  ] },
  { name: 'AI & Agentic Frameworks', Icon: FaBrain, items: [
    ['RAG', 'Document ingestion, retrieval, context grounding and citations'],
    ['LangChain / LangGraph', 'LLM integration and stateful agent orchestration'],
    ['LlamaIndex / Langflow', 'Document indexing and visual AI workflow design'],
    ['Prompt Engineering', 'Structured instructions for grounded responses']
  ] },
  { name: 'LLMs & AI Evaluation', Icon: FaChartLine, items: [
    ['OpenAI API / Gemini', 'Cloud model integration'],
    ['Ollama', 'Local model execution'],
    ['Langfuse / RAGAS', 'Tracing, retrieval evaluation and response quality']
  ] },
  { name: 'Databases & Caching', Icon: FaDatabase, items: [
    ['PostgreSQL / pgvector', 'Relational data, vector storage and similarity search'],
    ['SQLite', 'Local application data and historical records'],
    ['Redis', 'Caching and task queues']
  ] },
  { name: 'Cloud & DevOps', Icon: FaDocker, items: [
    ['Docker / Docker Compose', 'Containerised application and service deployments'],
    ['Linux / Ubuntu', 'Server environments and application hosting'],
    ['Vercel / Caddy', 'Web deployment, reverse proxy and HTTPS'],
    ['Git / GitHub', 'Version control and code collaboration']
  ] },
  { name: 'Authentication & Security', Icon: FaShieldAlt, items: [
    ['Keycloak', 'Identity and access management'],
    ['OAuth 2.0 / OpenID Connect', 'Delegated authorisation and single sign-on'],
    ['JWT / RBAC', 'Token validation and role-based permissions']
  ] },
  { name: 'Computer Vision & Automation', Icon: FaIndustry, items: [
    ['YOLO / OpenCV / OCR', 'Object detection, image processing and text recognition'],
    ['PLC / CODESYS', 'Industrial control logic and visualisation'],
    ['MQTT / Modbus RTU', 'Device communication and messaging'],
    ['ROS', 'Robotics application integration']
  ] },
  { name: 'Development & Collaboration', Icon: FaTools, items: [
    ['Jira / Notion', 'Issue tracking, documentation and project coordination'],
    ['Agile / Waterfall', 'Iterative and structured project delivery']
  ] }
];

export default function Skills() {
  return (
    <section id="skills" className="section shell">
      <div className="section-heading"><h2>Technical skills</h2><p>Technologies applied in professional development and independent software projects.</p></div>
      <div className="skills-grid">
        {groups.map(({name, Icon, items}) => (
          <article className="panel skill-group" key={name}>
            <h3 className="skill-group-title"><span className="skill-icon"><Icon aria-hidden="true" /></span>{name}</h3>
            <ul className="skill-list">
              {items.map(([skill, description]) => <li key={skill}><div><h4>{skill}</h4><p>{description}</p></div></li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
