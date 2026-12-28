import React from 'react';
import { FaBrain, FaCloud, FaDumbbell, FaGithub } from 'react-icons/fa';

const projects = [
  {
    name: 'RAG Workspace',
    subtitle: 'Self-Hosted RAG & Agentic AI Research Platform',
    status: 'Independent project',
    description: 'A self-hosted platform for document-grounded AI applications, combining hybrid retrieval, agentic workflows and measurable response quality.',
    highlights: [
      'Document ingestion and processing, with hybrid retrieval, vector search, reranking and reciprocal rank fusion.',
      'LLM integration and LangGraph agentic workflows that produce citation-grounded responses.',
      'AI evaluation and observability, asynchronous background processing, authentication and data isolation.'
    ],
    tools: ['Python', 'Django REST Framework', 'React', 'PostgreSQL', 'pgvector', 'Redis', 'Celery', 'Docker', 'LangChain', 'LangGraph', 'LlamaIndex', 'Langflow', 'Ollama', 'Langfuse', 'RAGAS'],
    Icon: FaBrain,
    url: 'https://github.com/mokzhizhuan/rag-agentic-ai-platform'
  },
  {
    name: 'Cedar Workspace',
    subtitle: 'Cloud-Based AI SaaS Platform',
    status: 'Ongoing development',
    description: 'A cloud-hosted AI workspace for knowledge management and document analysis, developed as an independent SaaS product.',
    highlights: [
      'AI-powered knowledge management and document analysis on a cloud-hosted application architecture.',
      'Authentication, account management and application security; subscription management and billing are in development.',
      'Containerised deployment with HTTPS and reverse proxy configuration.'
    ],
    tools: ['Python', 'Django', 'React', 'PostgreSQL', 'pgvector', 'Redis', 'Celery', 'Keycloak', 'Docker Compose', 'Linux', 'Ubuntu', 'Caddy'],
    Icon: FaCloud
  },
  {
    name: 'PlateStrong',
    subtitle: 'Fitness & Nutrition Tracking Application',
    status: 'Web test version',
    description: 'An independently developed consumer application that brings structured workouts, nutrition tracking and daily activity into one place.',
    highlights: [
      'Structured 30-day workout programmes for multiple fitness levels, with equipment and equipment-free options.',
      'Nutrition and food tracking with barcode scanning, workout logging and daily activity tracking.',
      'Google authentication, with the product website and web application deployed on Vercel.'
    ],
    tools: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'Vercel'],
    Icon: FaDumbbell,
    links: [['Product website', 'https://platestrong.vercel.app/'], ['Web application', 'https://platestrong-app.vercel.app/sign-in']]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section shell">
      <div className="section-heading"><h2>Featured engineering projects</h2><p>Independent AI and consumer application projects, developed separately from my professional employment.</p></div>
      <div className="projects-grid featured-projects">
        {projects.map(({name, subtitle, status, tools, description, highlights, Icon, url, links}) => (
          <article className="panel project-card featured-project" key={name}>
            <div className="project-card-top"><span className="project-icon"><Icon aria-hidden="true" /></span><span className="project-status">{status}</span></div>
            <h3>{name}</h3>
            <p className="project-subtitle">{subtitle}</p>
            <p>{description}</p>
            <ul className="project-highlights">{highlights.map(item => <li key={item}>{item}</li>)}</ul>
            <ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            {url && <a className="project-source" href={url} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> View source and architecture <span aria-hidden="true">↗</span></a>}
            {links && <div className="hero-actions">{links.map(([label, href]) => <a className="button secondary" key={href} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>)}</div>}
          </article>
        ))}
      </div>
      <div className="project-footer"><a className="button secondary" href="https://github.com/mokzhizhuan" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub profile <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}
