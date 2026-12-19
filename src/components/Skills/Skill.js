import {
  SiReact, SiTypescript, SiNodedotjs, SiPython, SiDocker, SiAmazonwebservices
} from 'react-icons/si';
import { FiCode, FiDatabase, FiCloud, FiCpu, FiServer, FiZap } from 'react-icons/fi';
import styles from './Skill.module.css';

const stack = [
  ['React', SiReact],
  ['Node.js', SiNodedotjs],
  ['Python', SiPython],
  ['TypeScript', SiTypescript],
  ['Docker', SiDocker],
  ['AWS', SiAmazonwebservices]
];

const categories = [
  ['Machine learning', FiCpu, ['Python', 'Model training', 'Model evaluation', 'scikit-learn', 'pandas', 'Text classification']],
  ['AI & automation', FiZap, ['AI chatbots', 'Workflow automation', 'RAG', 'OpenAI', 'Anthropic', 'Gemini', 'Azure Document Intelligence', 'PaddleOCR', 'ElevenLabs']],
  ['Frontend', FiCode, ['React', 'React Native', 'Redux', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3']],
  ['Backend & APIs', FiServer, ['Node.js', 'Express', 'Fastify', 'Flask', 'Java', 'GraphQL', 'REST APIs', 'WebSockets', 'SSE', 'JWT', 'Zod', 'Twilio', 'Plivo', 'Meta Ads API']],
  ['Databases', FiDatabase, ['MongoDB', 'PostgreSQL', 'Qdrant', 'Firebase', 'MySQL']],
  ['Cloud & tools', FiCloud, ['AWS Lambda', 'EC2', 'CloudFront', 'CI/CD', 'Docker', 'Kubernetes (basic)', 'Git', 'GitHub', 'Postman']]
];

export function CoreStack() {
  return (
    <div className={styles.strip}>
      <span className={styles.label}>Tech stack</span>
      <ul className={styles.logos}>
        {stack.map(([name, Icon]) => (
          <li key={name}>
            <Icon aria-hidden="true" />
            <span className={name === 'AWS' ? styles.visuallyHidden : ''}>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skill() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section split">
      <h2 id="skills-title" className="sectionTitle">Technical skills</h2>
      <div>
        {categories.map(([title, Icon, skills]) => (
          <div className={styles.category} key={title}>
            <h3><Icon aria-hidden="true" />{title}</h3>
            <ul>
              {skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
