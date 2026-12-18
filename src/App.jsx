import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionHeading from './components/SectionHeading';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Journey from './components/Journey';
import Contact from './components/Contact';
import { profile } from './data/siteData';

function About() {
  return <section className="section-shell section-pad about-section" id="about">
    <div className="about-image-wrap"><div className="about-image"><img src={profile.photo} alt="Kabitha portrait placeholder" loading="lazy"/></div><div className="about-image-caption"><span>BASED IN</span><strong>Puducherry, India</strong></div><span className="about-decoration">ABOUT / 01</span></div>
    <div className="about-copy"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><span className="muted-heading">Builder mindset.</span></>} text={profile.intro}/>
      <p className="about-extra">I’m currently pursuing B.Tech in Information Technology at Sri Manakula Vinayagar Engineering College. My journey is driven by curiosity — understanding how things work, experimenting with new tools and transforming ideas into useful digital experiences.</p>
      <p className="about-extra">I’m especially interested in AI-powered applications, full-stack development and problem-solving. I value consistent learning, thoughtful collaboration and building solutions that make a practical difference.</p>
      <div className="about-stats"><div><strong>AI</strong><span>EXPLORING</span></div><div><strong>WEB</strong><span>BUILDING</span></div><div><strong>∞</strong><span>LEARNING</span></div></div>
    </div>
  </section>;
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: .001 });
  useEffect(() => {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
    return () => reveal.disconnect();
  }, []);
  return <div className="app-shell">
    <motion.div className="reading-progress" style={{ scaleX }}/>
    <Navbar/>
    <main><Hero/><About/><Skills/><Projects/><Gallery/><Journey/><Contact/></main>
    <footer className="footer section-shell"><a href="#home" className="footer-brand">{profile.initials}<span>.</span></a><p>Designed with curiosity. Built with intention.</p><span>© {new Date().getFullYear()} {profile.name}. ALL RIGHTS RESERVED.</span></footer>
    <a href="#home" className="back-top" aria-label="Back to top"><ArrowUp size={18}/></a>
  </div>;
}
