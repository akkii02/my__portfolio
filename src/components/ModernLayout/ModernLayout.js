import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import Hero from './Hero';
import ProjectSection from './ProjectSection';
import Experience from '../Experience/Experience';
import Skill, { CoreStack } from '../Skills/Skill';
import Education from '../Education/Education';
import Footer from '../Footer/Footer';
import styles from './ModernLayout.module.css';

const sections = ['home', 'projects', 'experience', 'skills', 'education'];

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark';
    setDark(!dark);
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }

  return (
    <button className={styles.iconButton} onClick={toggleTheme} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
      {dark ? <FiSun /> : <FiMoon />}
    </button>
  );
}

function Header() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const elements = sections.map(id => document.getElementById(id));
    function trackSection() {
      const cutoff = window.innerHeight * .32;
      const current = elements.filter(el => el.getBoundingClientRect().top <= cutoff).pop();
      setActive(current?.id || 'home');
    }
    trackSection();
    window.addEventListener('scroll', trackSection, { passive: true });
    window.addEventListener('resize', trackSection);
    return () => {
      window.removeEventListener('scroll', trackSection);
      window.removeEventListener('resize', trackSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current.focus();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className={styles.header} ref={header}>
      <div className={`container ${styles.bar}`}>
        <a href="#home" aria-label="AS. Akshay Sable home" className={styles.logo} onClick={close}>
          AS<span>.</span>
        </a>
        <div className={styles.controls}>
          <ThemeButton />
          <a className={`button ${styles.talk}`} href="#contact" onClick={close}>
            Let’s talk <FiArrowUpRight aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            className={`${styles.menuButton} ${styles.iconButton}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={`${styles.nav} ${open ? styles.open : ''}`}>
          {sections.map(id => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={active === id ? 'location' : undefined}
              onClick={close}
            >
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function ModernLayout({ projects }) {
  return (
    <>
      <a href="#home" className={styles.skip}>Skip to content</a>
      <Header />
      <main className="container">
        <Hero />
        <CoreStack />
        <ProjectSection projects={projects} />
        <Experience />
        <Skill />
        <Education />
      </main>
      <Footer />
    </>
  );
}
