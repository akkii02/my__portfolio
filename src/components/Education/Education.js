import { FiAward } from 'react-icons/fi';
import styles from './Education.module.css';

const certificates = [
  ['JavaScript, Bootstrap & PHP', 'Udemy'],
  ['Node.js Basic to Advanced', 'Udemy'],
  ['Web Developer Internship Certificate', 'ABHYAZ']
];

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className={`section split ${styles.education}`}>
      <h2 id="education-title" className="sectionTitle">Education</h2>
      <div>
        <div className={styles.degree}>
          <h3>Bachelor of Engineering (B.E.)</h3>
          <span>2022</span>
        </div>
        <p className={styles.school}>P.R. Pote College of Engineering and Management</p>
        <p>Amravati, Maharashtra</p>
        <h3 className={styles.subtitle}>Certifications</h3>
        <ul>
          {certificates.map(([title, issuer]) => (
            <li key={title}>
              <FiAward aria-hidden="true" /> {title} <span>{issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
