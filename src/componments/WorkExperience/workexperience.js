import React from 'react';

const experience = [
  {
    "company": "Winsys Technology PTE LTD",
    "title": "Software Application Developer",
    "lines": [
      "Feb 2024 - Present",
      "Design and integrate RAG pipelines and OpenAI API workflows for internal tools and technical documentation, supporting troubleshooting and knowledge retrieval.",
      "Build REST APIs and PLC/MQTT data pipelines for alarm handling, real-time monitoring and historical PostgreSQL/SQLite storage.",
      "Develop multi-camera computer vision applications using Python, YOLO and OpenCV, with FastAPI/Django backends and a React dashboard.",
      "Lead bug tracking, testing and technical documentation across 20+ software and automation projects using Git, Jira and Notion."
    ]
  },
  {
    "company": "NCS PTE LTD",
    "title": "ServiceNow Consultant",
    "lines": [
      "Aug 2022 - Dec 2023",
      "Supported service request resolution with an Automated Test Framework, and assessed incident reports and change requests with senior developers.",
      "Trained over 10 system team members on system workflows and supported upgrades to the ServiceNow Utah and Vancouver releases in an Agile team."
    ]
  },
  {
    "company": "NCS PTE LTD",
    "title": "PeopleSoft Consultant",
    "lines": [
      "Jan 2022 - Jul 2022",
      "Modified 10+ PeopleSoft programs to implement new features and improve client report generation.",
      "Worked across the software development life cycle and contributed to weekly team reviews of development activities."
    ]
  }
];

export default function Work() {
  return (
    <section id="workexperience" className="section shell">
      <div className="section-heading"><h2>Work experience</h2><p>Professional experience in software development and enterprise applications.</p></div>
      <div className="timeline">{experience.map(job => (
        <article className="panel job" key={job.title}>
          <div className="job-meta"><span className="company">{job.company}</span><span className="job-date">{job.lines[0]}</span></div>
          <h3>{job.title}</h3>
          <ul>{job.lines.slice(1).map(line => <li key={line}>{line}</li>)}</ul>
        </article>
      ))}</div>
    </section>
  );
}
