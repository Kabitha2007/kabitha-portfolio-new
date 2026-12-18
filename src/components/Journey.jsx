import { motion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { timeline, achievements } from '../data/siteData';
const icons = { trophy: '🏆', medal: '🎖️', sparkles: '✦', users: '◎' };
export default function Journey() {
  return <section className="section-shell section-pad" id="journey">
    <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning. Leading.<br/><span className="muted-heading">Building with purpose.</span></>} text="Every experience adds a new perspective — from team leadership to building practical technology."/>
    <div className="journey-layout"><div className="timeline">{timeline.map((item, i) => <motion.div className="timeline-item" key={item.title} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><span className="timeline-marker"/><span className="eyebrow">{item.date}</span><h3>{item.title}</h3><p>{item.text}</p></motion.div>)}</div>
    <div className="education-card"><span className="education-icon"><BriefcaseBusiness/></span><span className="eyebrow">EDUCATION</span><h3>B.Tech — Information Technology</h3><p>Sri Manakula Vinayagar Engineering College</p><div className="education-foot"><span>2024 — 2028</span><span>UNDERGRADUATE</span></div></div></div>
    <div className="achievements-head"><div><span className="eyebrow">MILESTONES</span><h3>Small wins. Big motivation.</h3></div><span className="small-label">ACHIEVEMENTS / 04</span></div>
    <div className="achievement-grid">{achievements.map((a, i) => <motion.article key={a.title} className="achievement-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}><span className="achievement-symbol">{icons[a.icon]}</span><h4>{a.title}</h4><p>{a.detail}</p></motion.article>)}</div>
  </section>;
}
