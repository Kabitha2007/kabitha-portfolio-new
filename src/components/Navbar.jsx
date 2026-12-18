import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/siteData';

const links = ['Home', 'About', 'Skills', 'Projects', 'Gallery', 'Journey', 'Contact'];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id === 'journey' ? 'Journey' : entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1)); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    links.forEach(link => { const el = document.getElementById(link.toLowerCase()); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <header className="navbar">
    <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">K</span><span>{profile.name}<small>DEVELOPER PORTFOLIO</small></span></a>
    <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
      {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} className={active === link ? 'active' : ''} onClick={() => setOpen(false)}>{link}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15}/></a>
    </nav>
  </header>;
}
