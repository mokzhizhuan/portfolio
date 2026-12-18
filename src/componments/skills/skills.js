import React from 'react';
import { FaCode, FaServer, FaReact, FaBrain, FaProjectDiagram, FaDatabase, FaShieldAlt, FaDocker, FaChartLine, FaIndustry, FaTools } from 'react-icons/fa';

const groups = [
  { name: 'Programming languages', Icon: FaCode, items: [
    ['Python', 'Backend services, automation and AI applications'],
    ['TypeScript / JavaScript', 'Typed React applications and web development'],
    ['Java / SQL / Structured Text', 'Application development, relational queries and PLC logic']
  ] },
  { name: 'Backend & APIs', Icon: FaServer, items: [
    ['Django / Django REST Framework', 'REST services, database-backed APIs and application architecture'],
    ['FastAPI / Spring Boot', 'Service development and integrations'],
    ['REST APIs / SSE / MQTT', 'System integration, streaming responses and real-time messaging']
  ] },
  { name: 'AI application frameworks', Icon: FaBrain, items: [
    ['LangChain', 'LLM integration, retrieval pipelines and chain composition'],
    ['LangGraph', 'Stateful agent orchestration, graph execution and checkpointing'],
    ['LlamaIndex', 'Document indexing, retrieval and knowledge-base applications'],
    ['Langflow', 'Visual AI workflow design and flow execution']
  ] },
  { name: 'RAG & data engineering', Icon: FaDatabase, items: [
    ['RAG engineering', 'Document ingestion, chunking, embeddings, context grounding and citations'],
    ['PostgreSQL / pgvector', 'Vector storage, similarity retrieval and relational data'],
    ['Hybrid search / reranking', 'Keyword and vector retrieval, result fusion and relevance refinement'],
    ['SQLite / SQL', 'Application data, historical records and queries']
  ] },
  { name: 'LLM integration & agent workflows', Icon: FaProjectDiagram, items: [
    ['Ollama / OpenAI integration', 'Local model execution and optional cloud model integration'],
    ['State / checkpointing', 'Persistent workflow state and resumable execution'],
    ['Tool calling / MCP / approvals', 'Bounded agent tools and human approval workflows']
  ] },
  { name: 'AI quality & observability', Icon: FaChartLine, items: [
    ['RAGAS', 'Retrieval and response quality evaluation'],
    ['LangSmith / Langfuse', 'Tracing, evaluation and AI execution diagnostics'],
    ['Benchmarks / regression testing', 'Framework comparison, reproducible tests and release checks']
  ] },
  { name: 'Backend reliability', Icon: FaServer, items: [
    ['Celery / Redis', 'Background jobs, task queues and caching'],
    ['Retries / cancellation', 'Controlled failure handling and asynchronous job recovery'],
    ['Idempotency / transactions', 'Duplicate execution prevention and reliable state changes']
  ] },
  { name: 'Authentication & security', Icon: FaShieldAlt, items: [
    ['Keycloak / JWT', 'Authentication, token validation and identity integration'],
    ['RBAC / owner isolation', 'Permission mapping and application data boundaries'],
    ['HTTPS / secrets handling', 'Secure deployment configuration and credential management']
  ] },
  { name: 'Cloud & DevOps', Icon: FaDocker, items: [
    ['Docker / Docker Compose', 'Containerized application and service deployments'],
    ['Linux / VPS / Caddy', 'Cloud staging, reverse proxy and HTTPS deployment'],
    ['Git / GitHub / CI checks', 'Version control, automated checks and releases'],
    ['Stripe sandbox', 'Subscription and payment integration testing']
  ] },
  { name: 'Frontend & GUI', Icon: FaReact, items: [
    ['React / TypeScript', 'Application interfaces, dashboards and responsive UI'],
    ['HTML / CSS / Thymeleaf', 'Web interface structure, styling and templates'],
    ['Tkinter / CODESYS HMI', 'Desktop GUI and industrial visualization']
  ] },
  { name: 'Automation & computer vision', Icon: FaIndustry, items: [
    ['CODESYS / PLC / Modbus RTU', 'Industrial control logic and device communication'],
    ['YOLO / OpenCV', 'Object detection, people counting and multi-camera processing'],
    ['WebVisu / MQTT', 'Industrial monitoring interfaces and messaging']
  ] },
  { name: 'Monitoring & development tools', Icon: FaTools, items: [
    ['Grafana / SQL dashboards', 'Visualization and operational monitoring'],
    ['Jira / Notion', 'Issue tracking, documentation and project coordination'],
    ['Testing / troubleshooting', 'Application verification, diagnosis and maintenance']
  ] }
];

export default function Skills() {
  return (
    <section id="skills" className="section shell">
      <div className="section-heading"><h2>Technical skills</h2><p>Technologies applied in professional development and explored through hands-on personal engineering projects.</p></div>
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
