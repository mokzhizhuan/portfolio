import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

jest.mock('@emailjs/browser', () => ({ sendForm: jest.fn() }));

let container;
let root;
beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

test('renders the existing profile artwork and professional sections', () => {
  expect(container.querySelector('h1').textContent).toContain('Mok Zhi Zhuan');
  expect(container.querySelector('#intro img').getAttribute('alt')).toBe('Profile artwork');
  for (const id of ['intro', 'workexperience', 'projects', 'skills', 'education', 'contact']) {
    expect(container.querySelector('#' + id)).not.toBeNull();
  }
});

test('all internal navigation links point to existing sections', () => {
  const links = container.querySelectorAll('a[href^="#"]');
  for (const link of links) {
    expect(container.querySelector(link.getAttribute('href'))).not.toBeNull();
  }
});

test('mobile navigation opens and closes after choosing a link', () => {
  const button = container.querySelector('.menu-toggle');
  act(() => button.click());
  expect(button.getAttribute('aria-expanded')).toBe('true');
  act(() => container.querySelector('#main-menu a[href="#workexperience"]').click());
  expect(button.getAttribute('aria-expanded')).toBe('false');
});

test('contact form retains the email template field names and required fields', () => {
  for (const name of ['your_name', 'your_email', 'message']) {
    const field = container.querySelector('[name="' + name + '"]');
    expect(field.required).toBe(true);
  }
});

test('showcases the selected independent projects in order', () => {
  const projects = container.querySelector('#projects');
  const names = [...projects.querySelectorAll('.project-card h3')].map(heading => heading.textContent);
  expect(names).toEqual(['RAG Workspace', 'Cedar Workspace', 'PlateStrong']);
  expect(projects.textContent).toContain('Ongoing development');
  expect(projects.querySelector('a[href="https://platestrong.vercel.app/"]')).not.toBeNull();
  expect(projects.querySelector('a[href="https://platestrong-app.vercel.app/sign-in"]')).not.toBeNull();
  expect(projects.textContent).not.toContain('FPS Game Project');
  expect(projects.querySelector('a[href*="cedar-workspace"]')).toBeNull();
});

test('technical skills cover AI engineering and existing professional skills', () => {
  const skills = container.querySelector('#skills').textContent;
  for (const item of ['LangGraph', 'Langflow', 'RAGAS', 'Langfuse', 'Gemini', 'pgvector', 'Celery', 'Redis', 'Keycloak', 'OpenID Connect', 'Vercel', 'OpenCV', 'Modbus RTU']) {
    expect(skills).toContain(item);
  }
});
