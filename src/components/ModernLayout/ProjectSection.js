import { useLayoutEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMinus, FiPlus, FiX } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import styles from './ProjectSection.module.css';

function ProjectDetails({ project, onClose }) {
  const ref = useRef(null);

  // Close while the dialog is still mounted so the browser returns focus to the trigger.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-name"
      className={styles.dialog}
      onCancel={onClose}
      onClick={event => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className={styles.detail}>
        <div className={styles.topLine}>
          <span>{project.company || 'Personal project'}</span>
          <button aria-label="Close project" onClick={onClose}><FiX /></button>
        </div>
        <h3 id="project-name">{project.name}</h3>
        <p>{project.description}</p>
        <h4>What I built</h4>
        <ul className={styles.highlights}>
          {project.details.map(item => <li key={item}>{item}</li>)}
        </ul>
        <ul className={styles.tags} aria-label="Technologies">
          {project.technologies.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        {(project.deploy || project.github) && (
          <div className={styles.links}>
            {project.deploy && (
              <a className="button" href={project.deploy} target="_blank" rel="noreferrer">
                Live demo <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a className="button buttonOutline" href={project.github} target="_blank" rel="noreferrer">
                <SiGithub aria-hidden="true" /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function ProjectSection({ projects }) {
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const featured = projects.filter(project => project.artwork);
  const others = projects.filter(project => !project.artwork);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <h2 id="projects-title" className="sectionTitle">Selected projects</h2>
      <div className={styles.gallery}>
        {featured.map(project => (
          <article key={project.name} className={styles.project}>
            <div className={styles.artwork}>
              <img loading="lazy" src={project.artwork} width="640" height="430" alt="" />
            </div>
            <div className={styles.byline}>{project.company || 'Personal project'}</div>
            <h3>
              <button onClick={() => setSelected(project)}>
                {project.name}<FiArrowUpRight aria-hidden="true" />
              </button>
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
      <button className={styles.expand} aria-expanded={expanded} aria-controls="more-projects" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show fewer projects' : `View ${others.length} more projects`}
        {expanded ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
      </button>
      <div id="more-projects" hidden={!expanded}>
        {others.map(project => (
          <button key={project.name} className={styles.row} onClick={() => setSelected(project)}>
            <span>{project.name}</span>
            <span>{project.company || 'Personal project'}</span>
            <FiArrowUpRight aria-hidden="true" />
          </button>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
