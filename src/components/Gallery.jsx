import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Modal from './Modal';
import { gallery } from '../data/siteData';

export default function Gallery() {
  const categories = ['All', ...new Set(gallery.map(item => item.category))];
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const visible = useMemo(() => filter === 'All' ? gallery : gallery.filter(item => item.category === filter), [filter]);
  const currentIndex = active ? visible.findIndex(item => item.id === active.id) : -1;
  const move = (step) => { if (!visible.length) return; setActive(visible[(currentIndex + step + visible.length) % visible.length]); };
  return <section className="section-shell section-pad gallery-section" id="gallery">
    <SectionHeading eyebrow="BEYOND THE SCREEN" title={<>Moments, milestones<br/><span className="muted-heading">and making things happen.</span></>} text="A visual journal of the people, projects and experiences behind the work. Replace these sample photos with your own."/>
    <div className="filter-row gallery-filters">{categories.map(c => <button key={c} className={filter === c ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(c)}>{c}</button>)}</div>
    <motion.div layout className="gallery-grid">{visible.map((item, i) => <motion.button layout key={item.id} className={`gallery-item gallery-item-${i % 5}`} onClick={() => setActive(item)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><img src={item.image} alt={item.title} loading="lazy"/><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><Expand size={18}/></span></motion.button>)}</motion.div>
    <Modal open={!!active} onClose={() => setActive(null)} className="lightbox-modal">{active && <><div className="lightbox-image-wrap"><img src={active.image} alt={active.title}/><button className="lightbox-arrow left" onClick={() => move(-1)} aria-label="Previous image"><ArrowLeft/></button><button className="lightbox-arrow right" onClick={() => move(1)} aria-label="Next image"><ArrowRight/></button></div><div className="lightbox-caption"><div><span className="eyebrow">{active.category}</span><h3>{active.title}</h3><p>{active.description}</p></div><span className="lightbox-count">{currentIndex + 1} / {visible.length}</span></div></>}</Modal>
  </section>;
}
