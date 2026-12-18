import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, X, Layers3 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Modal from './Modal';
import { projects } from '../data/siteData';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const filters = ['All', 'AI & Healthcare', 'Innovation', 'AI & Agriculture'];
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return <section className="section-shell section-pad" id="projects">
    <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas made tangible<span className="gradient-dot">.</span></>} text="A selection of projects exploring practical problems through technology."/>
    <div className="project-toolbar"><span className="small-label">FEATURED PROJECTS / 03</span><div className="filter-row">{filters.map(f => <button key={f} className={filter === f ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
    <div className="projects-grid">{visible.map((project, i) => <motion.article layout key={project.id} className="project-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
      <button className="project-image-button" onClick={() => setSelected(project)} aria-label={`View ${project.name} details`}><img src={project.image} alt={`${project.name} project cover`} loading="lazy" onError={e => e.currentTarget.style.opacity = '.2'}/><span className="image-label">{project.category}</span><span className="image-open"><ArrowUpRight/></span></button>
      <div className="project-info"><div className="project-meta"><span>{project.number} / PROJECT</span><span className="project-line"/></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <div className="project-actions"><button className="text-link" onClick={() => setSelected(project)}>View details <ArrowUpRight size={15}/></button><div className="project-external">{project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live demo"><ExternalLink size={17}/></a>}</div></div>
      </div>
    </motion.article>)}</div>
    <Modal open={!!selected} onClose={() => setSelected(null)} className="project-modal">{selected && <><img className="modal-cover" src={selected.image} alt="Project cover"/><span className="eyebrow">{selected.category} · {selected.number}</span><h2>{selected.name}</h2><p>{selected.details}</p><div className="project-stack">{selected.stack.map(s => <span key={s}>{s}</span>)}</div><div className="modal-actions">{selected.live ? <a className="button button-primary" href={selected.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16}/></a> : <span className="button button-disabled">Live demo coming soon</span>}{selected.github ? <a className="button button-secondary" href={selected.github} target="_blank" rel="noreferrer"><Github size={16}/> Repository</a> : <span className="button button-disabled">Repository coming soon</span>}</div></>}</Modal>
  </section>;
}
