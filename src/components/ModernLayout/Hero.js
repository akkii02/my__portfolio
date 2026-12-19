import { FiArrowDown, FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { email, github, linkedin } from '../../data/contact';
import portrait from '../assets/akshay.webp';
import styles from './Hero.module.css';

function Portrait() {
  return (
    <div className={styles.art}>
      <div className={styles.disc} />
      <div className={styles.portrait}>
        <img src={portrait} width="1920" height="1440" alt="Akshay Sable" />
      </div>
      <span className={styles.note} aria-hidden="true">That’s me!</span>
      <svg className={styles.doodles} viewBox="0 0 560 490" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* Hand-drawn arrow and emphasis marks */}
        <g strokeWidth="2.65" transform="translate(13 -3)">
          <path d="M507 68c-4 17-21 42-42 35-15-5-5-26 6-20 13 8-12 39-67 20" />
          <path d="m422 96-21 6 12 15" />
        </g>
        <path strokeWidth="5.4" transform="translate(-12 -7)" d="m105 80 28 23m-1-51 17 36M80 114l40 10" />
        <g strokeWidth="3.4" transform="translate(-20 6)">
          <path d="M50 294c0 20 6 29 22 33-16 2-24 11-27 31-1-18-6-29-21-33 16-4 23-11 26-31Z" />
          <path fill="currentColor" strokeWidth="1" d="M76 275c0 11 4 16 12 18-9 0-13 6-14 16-1-10-4-15-12-17 9-3 13-7 14-17Z" />
        </g>
        <g className={styles.code} strokeWidth="5" transform="translate(22 9) rotate(12 480 400)">
          <path d="m457 379-21 21 21 14m47-36 20 14-17 20m-20-49-16 67" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="intro" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.availability}>Available for work</p>
        <h1 className={styles.name} id="intro">Akshay Sable<span>.</span></h1>
        <p className={styles.role}>Full-Stack Developer</p>
        <p className={styles.bio}>
          I build web and mobile apps with React and Node.js. I also train models in Python, develop AI chatbots and automate document review.
        </p>
        <div className={styles.actions}>
          <a className="button" href="#projects">View projects <FiArrowDown aria-hidden="true" /></a>
          <a className="button buttonOutline" href={process.env.PUBLIC_URL + '/resume.pdf'} download="Akshay-Sable-Resume.pdf">
            Resume <FiDownload aria-hidden="true" />
          </a>
        </div>
        <div className={styles.socials}>
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub aria-hidden="true" /></a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SiLinkedin aria-hidden="true" /></a>
          <a href={`mailto:${email}`} aria-label="Email Akshay"><FiMail aria-hidden="true" /></a>
          <span className={styles.location}><FiMapPin aria-hidden="true" /> Pune, India</span>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
