import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profile } from '../data/siteData';

export default function Hero() {
  return <section className="hero section-shell" id="home">
    <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
    <div className="hero-copy">
      <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span/> OPEN TO LEARNING & OPPORTUNITIES</motion.div>
      <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>HELLO, I'M</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: .65 }}>{profile.name}<span className="gradient-dot">.</span></motion.h1>
      <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 }}>AI Builder <i>×</i> MERN Stack Developer</motion.h2>
      <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>{profile.headline}</motion.p>
      <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .62 }}>{profile.intro}</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .72 }}>
        <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
        <a className="button button-secondary" href={profile.resume} download>Download resume <ArrowDown size={16}/></a>
      </motion.div>
      <div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a><span className="social-line"/><span className="social-caption">CONNECT WITH ME</span></div>
    </div>
    <motion.div className="hero-visual" initial={{ opacity: 0, scale: .9, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: .4, duration: .8 }}>
      <div className="portrait-glow"/><div className="portrait-frame"><img src={profile.photo} alt="Portrait placeholder for Kabitha" onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80'; }}/></div>
      <div className="floating-tag tag-top"><Sparkles size={15}/> Curious by nature</div>
      <div className="floating-tag tag-bottom"><span className="tag-dot"/> Building what's next</div>
      <div className="visual-index">01 <span/> 04</div>
    </motion.div>
    <a className="scroll-cue" href="#about"><span className="scroll-wheel"/> SCROLL TO EXPLORE</a>
    <div className="hero-side-note">CODE · CREATE · ITERATE</div>
  </section>;
}
