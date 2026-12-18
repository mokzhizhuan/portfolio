import React from 'react';

const experience = [
  {
    "company": "Winsys Technology PTE LTD",
    "title": "Software Application Developer",
    "lines": [
      "Feb 2024 - Present",
      "Develop automation and monitoring systems using CODESYS, Python, React, FastAPI/Django, and Tkinter.",
      "Work with PLC communication, REST APIs, MQTT, databases, alarm handling, and historical data systems.",
      "Develop Python-based GUI and computer vision applications, including multi-camera systems.",
      "Handle testing, bug tracking, documentation, and project coordination using Jira, Notion, and Git."
    ]
  },
  {
    "company": "NCS PTE LTD",
    "title": "ServiceNow Consultant",
    "lines": [
      "Aug 2022 - Dec 2023",
      "Supported ServiceNow development, testing, troubleshooting, incident handling, and system upgrades.",
      "Worked with automated testing, system configuration, documentation, and Agile development activities."
    ]
  },
  {
    "company": "NCS PTE LTD",
    "title": "PeopleSoft Consultant",
    "lines": [
      "Jan 2022 - Jul 2022",
      "Modified and maintained PeopleSoft applications and supported new system features and reports.",
      "Worked with development, testing, troubleshooting, and system documentation processes."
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
