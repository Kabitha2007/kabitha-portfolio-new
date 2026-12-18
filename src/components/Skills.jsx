import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Server, Database, BrainCircuit, Wrench, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skills } from '../data/siteData';
const icons = [Code2, Globe, Server, Database, BrainCircuit, Wrench];
export default function Skills() {
  const [selected, setSelected] = useState('All');
  const categories = ['All', ...skills.map(s => s.category)];
  const shown = selected === 'All' ? skills : skills.filter(s => s.category === selected);
  return <section className="section-shell section-pad" id="skills">
    <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills that turn ideas<br/><span className="muted-heading">into working products.</span></>} text="A growing toolkit across software development, AI and product building."/>
    <div className="filter-row skill-filters">{categories.map(c => <button key={c} className={selected === c ? 'filter-chip selected' : 'filter-chip'} onClick={() => setSelected(c)}>{c}</button>)}</div>
    <div className="skills-grid">{shown.map((group, i) => { const Icon = icons[skills.indexOf(group)]; return <motion.article layout key={group.category} className="skill-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
      <div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span><span className="card-arrow"><ArrowUpRight size={17}/></span></div>
      <h3>{group.category}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
    </motion.article>; })}</div>
  </section>;
}
