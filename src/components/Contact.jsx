import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/siteData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please complete every field before sending.' }); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' }); return;
    }
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (service && template && key) {
      try {
        const emailjs = await import('@emailjs/browser');
        await emailjs.default.send(service, template, { from_name: form.name, reply_to: form.email, subject: form.subject, message: form.message }, key);
        setStatus({ type: 'success', text: 'Thanks! Your message has been sent.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({ type: 'error', text: 'Message could not be sent. Please try emailing me directly.' });
      }
    } else {
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      window.location.href = mailto;
      setStatus({ type: 'success', text: 'Your email app should open with your message. Configure EmailJS for direct in-site sending.' });
    }
  };
  return <section className="section-shell section-pad contact-section" id="contact">
    <SectionHeading eyebrow="HAVE AN IDEA?" title={<>Let's build something<br/><span className="muted-heading">meaningful together.</span></>} text="Have a project, opportunity or just want to talk about technology? My inbox is open."/>
    <div className="contact-layout"><div className="contact-details"><span className="eyebrow">GET IN TOUCH</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight/></a><p>I’m always interested in connecting with curious people, creative teams and opportunities to learn by building.</p><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href={`mailto:${profile.email}`}><Mail/> Email <ArrowUpRight/></a></div><div className="contact-note"><span/> Usually happy to hear from you</div></div>
    <form className="contact-form" onSubmit={submit} noValidate><div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Jane Smith" autoComplete="name"/></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="jane@email.com" autoComplete="email"/></label></div><label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="Let's work together"/></label><label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about what you have in mind..." rows="5"/></label><button className="button button-primary form-submit" type="submit">Send message <Send size={16}/></button>{status.text && <p className={`form-status ${status.type}`}>{status.type === 'success' ? <CheckCircle2 size={16}/> : <AlertCircle size={16}/>} {status.text}</p>}</form></div>
  </section>;
}
