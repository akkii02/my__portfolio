import { useEffect, useState } from 'react';
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { email, github, linkedin } from '../../data/contact';
import styles from './Footer.module.css';

function CopyEmail() {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied!');
    } catch {
      setFeedback('Select the address to copy it manually.');
    }
  }

  return (
    <>
      <button onClick={copy} aria-label="Copy email address" title="Copy email address">
        {feedback === 'Copied!' ? <FiCheck /> : <FiCopy />}
      </button>
      <span role="status">{feedback}</span>
    </>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <h2>Let’s work together.</h2>
        <div className={styles.contact}>
          <a href={`mailto:${email}`}>{email} <FiArrowUpRight aria-hidden="true" /></a>
          <CopyEmail />
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Akshay Sable</span>
          <a href={github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden="true" /></a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          <a href="#home" className={styles.back}>Back to top <FiArrowUp aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
