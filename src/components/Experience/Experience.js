import { FiChevronDown } from 'react-icons/fi';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'React.js Developer',
    company: 'Vidya Online Services',
    location: 'Pune',
    duration: 'Jan 2026 – Present',
    description: [
      'Built a web and mobile wallet for campuses and malls, with real-time balances, transfers and transaction history.',
      'Automate tender review with two AI agents. One finds evidence in the documents and the other checks it against the source pages.',
      'Route requests across OpenAI, Anthropic and Gemini, and track token usage and costs in a PostgreSQL dashboard.'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'Provaantech Pvt Ltd',
    location: 'Hinjewadi, Pune',
    duration: 'Oct 2024 – Dec 2025',
    description: [
      'Built and maintained apps with React, Node.js, Express and MongoDB, streaming live updates through WebSockets and server-sent events.',
      'Developed an AI calling assistant that handled 1,000+ concurrent calls through Twilio and Plivo.',
      'Automated campaign management and lead syncing through the Meta Ads API.',
      'Built an AI chatbot with OpenAI and ElevenLabs to answer automotive support questions and help generate sales leads.',
      'Deployed applications to AWS Lambda and EC2 using automated CI/CD pipelines.'
    ]
  },
  {
    role: 'Software Engineer Intern',
    company: 'Provaantech Pvt Ltd',
    location: 'Hinjewadi, Pune',
    duration: 'Jul 2024 – Sep 2024',
    description: [
      'Built the company website with React and Tailwind CSS.',
      'Created a JWT-protected admin panel for publishing and editing blog posts and job listings.'
    ]
  },
  {
    role: 'Web Developer Intern',
    company: 'ABHYAZ',
    location: 'Remote',
    duration: 'Jun 2022 – Aug 2022',
    description: [
      'Built responsive interface components for an AI coding education platform.',
      'Worked with designers to keep the interface consistent across screen sizes.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section split">
      <div>
        <h2 id="experience-title" className="sectionTitle">Experience</h2>
        <div className={styles.metrics}>
          <p><strong>2+</strong> Years of experience</p>
          <p><strong>50+</strong> Projects</p>
        </div>
      </div>
      <div>
        {experiences.map(({ role, company, location, duration, description }, index) => (
          <details key={role} className={styles.job} open={index === 0}>
            <summary>
              <span className={styles.role}>{role}</span>
              <span className={styles.duration}>{duration}</span>
              <span className={styles.company}>{company} <span>· {location}</span></span>
              <FiChevronDown aria-hidden="true" />
            </summary>
            <ul>
              {description.map(item => <li key={item}>{item}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
