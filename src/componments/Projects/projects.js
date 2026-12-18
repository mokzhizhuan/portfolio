import React from 'react';
import { FaBrain, FaCloud, FaGithub } from 'react-icons/fa';

const projects = [
  {
    name: 'RAG Workspace',
    subtitle: 'Self-hosted AI engineering platform',
    status: 'Personal engineering project',
    description: 'A hands-on research and portfolio platform for building document-grounded AI applications, exploring retrieval quality, agent orchestration and backend reliability.',
    highlights: [
      'Document ingestion, chunking and embeddings; hybrid retrieval, reranking and cited answers.',
      'Multi-framework RAG and agent workflows with persistent state, conditional routing and human approval.',
      'Asynchronous processing, retry and recovery, access control, evaluation and observability.'
    ],
    tools: ['Python', 'Django REST', 'React / TypeScript', 'PostgreSQL / pgvector', 'Ollama', 'LangGraph', 'Celery / Redis', 'Docker'],
    Icon: FaBrain,
    url: 'https://github.com/mokzhizhuan/rag-agentic-ai-platform'
  },
  {
    name: 'Cedar Workspace',
    subtitle: 'Cloud-hosted AI SaaS',
    status: 'In development and testing',
    description: 'A cloud-hosted edition built on the RAG Workspace foundation, focused on turning AI capabilities into a usable SaaS product and improving deployment and operational skills.',
    highlights: [
      'AI knowledge and document workflows, account management and authentication.',
      'Subscription and payment integration using the Stripe sandbox.',
      'VPS deployment, HTTPS, containerized services and operational testing.'
    ],
    tools: ['Django REST', 'React / TypeScript', 'PostgreSQL / pgvector', 'Keycloak', 'Stripe sandbox', 'Docker Compose', 'Linux / VPS', 'HTTPS'],
    Icon: FaCloud
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section shell">
      <div className="section-heading"><h2>Featured engineering projects</h2><p>Personal projects focused on AI application engineering, backend architecture and cloud product development.</p></div>
      <div className="projects-grid featured-projects">
        {projects.map(({name, subtitle, status, tools, description, highlights, Icon, url}) => (
          <article className="panel project-card featured-project" key={name}>
            <div className="project-card-top"><span className="project-icon"><Icon aria-hidden="true" /></span><span className="project-status">{status}</span></div>
            <h3>{name}</h3>
            <p className="project-subtitle">{subtitle}</p>
            <p>{description}</p>
            <ul className="project-highlights">{highlights.map(item => <li key={item}>{item}</li>)}</ul>
            <ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            {url && <a className="project-source" href={url} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> View source and architecture <span aria-hidden="true">↗</span></a>}
          </article>
        ))}
      </div>
      <div className="project-footer"><a className="button secondary" href="https://github.com/mokzhizhuan" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub profile <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}
