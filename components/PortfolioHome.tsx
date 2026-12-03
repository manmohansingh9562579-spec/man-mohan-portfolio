'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Sun, X, CheckCircle2, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '@/lib/data';
import { site } from '@/lib/site';

const nav = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Journey', id: 'journey' },
  { label: 'Contact', id: 'contact' },
];

const skillGroups = [
  { title: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS'] },
  { title: 'Backend & Data', items: ['Node.js', 'REST APIs', 'MongoDB', 'Mongoose'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Figma'] },
];

const journey = [
  { date: '2025 — 2029', title: 'B.Tech · Computer Science & Engineering', place: 'Medi-Caps University, Indore', detail: 'Building strong foundations in programming, computer science and software development.' },
  { date: '2026', title: 'MERN Stack Certificate', place: 'Sector Skill Council · NASSCOM', detail: 'Completed a certificate programme focused on the MERN stack.' },
  { date: '2026', title: 'Hackathons & builder communities', place: 'Indore · University events', detail: 'Participated in developer events and collaborative problem-solving experiences.' },
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export default function PortfolioHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ kind: 'success' | 'error' | 'idle'; message: string }>({ kind: 'idle', message: '' });

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const next = saved === 'dark' || saved === 'light' ? saved : preferred;
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 10) {
      setStatus({ kind: 'error', message: 'Please enter your name, a valid email and a message of at least 10 characters.' });
      return;
    }
    setSending(true);
    setStatus({ kind: 'idle', message: '' });
    try {
      const payload = new FormData();
      payload.append('access_key', '4b326738-8cea-41a1-ac0b-a380e7bce741');
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      payload.append('message', form.message.trim());
      payload.append('subject', 'New message from your portfolio website');
      payload.append('from_name', 'Man Mohan Singh Portfolio');
      payload.append('botcheck', '');
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload, headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Message could not be sent. Please try again.');
      setForm({ name: '', email: '', message: '' });
      setStatus({ kind: 'success', message: 'Message sent successfully. Thank you for reaching out!' });
    } catch {
      setStatus({ kind: 'error', message: 'Unable to send right now. Please email me directly instead.' });
    } finally {
      setSending(false);
    }
  };

  const liveProjects = projects.filter(project => project.status === 'Live');

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home">manmohan<span>.</span></a>
          <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
            {nav.map(item => <a key={item.id} href={'#' + item.id} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="theme-button" onClick={toggleTheme} aria-label="Toggle colour theme">{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button>
            <a className="header-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="availability-dot" /> COMPUTER SCIENCE STUDENT · DEVELOPER</div>
            <p className="hero-intro">Hello, I'm</p>
            <h1>Man Mohan<br /><span>Singh.</span></h1>
            <p className="hero-description">I build thoughtful digital products and enjoy turning ideas into useful, working software. Currently learning, building and growing as a software developer.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href={site.resume} target="_blank" rel="noreferrer">View résumé</a>
            </div>
            <div className="social-links">
              <a href={site.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={'mailto:' + site.email}><Mail size={16} /> Email</a>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-note">A LITTLE INTRODUCTION <span>01 / 05</span></div>
            <div className="portrait-frame"><Image src="/images/profile.jpg" alt="Portrait of Man Mohan Singh" fill priority sizes="(max-width: 760px) 80vw, 420px" /></div>
            <div className="portrait-caption"><span>BASED IN INDORE, INDIA</span><span>OPEN TO LEARNING & COLLABORATION</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about-section section-wrap section-divider" id="about">
          <Reveal className="section-label"><span>01</span> ABOUT ME</Reveal>
          <div className="about-content">
            <Reveal><h2>Curious by nature.<br /><span>Builder by practice.</span></h2></Reveal>
            <Reveal delay={0.1} className="about-copy">
              <p>I'm a Computer Science & Engineering student at Medi-Caps University, Indore. I enjoy learning how technology works and using that knowledge to create practical web experiences.</p>
              <p>My approach is simple: understand the problem, build a clear solution, test it, and keep improving. Alongside project work, I'm strengthening my foundations in Java, data structures and algorithms.</p>
              <div className="about-facts">
                <div><span>EDUCATION</span><strong>B.Tech · CSE</strong></div>
                <div><span>UNIVERSITY</span><strong>Medi-Caps University</strong></div>
                <div><span>LOCATION</span><strong>Indore, India</strong></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="skills-section section-wrap section-divider" id="skills">
          <Reveal><div className="section-heading"><div><span className="section-number">02 /</span><p className="section-kicker">MY TOOLKIT</p><h2>Technologies I work with.</h2></div><p className="section-note">A practical set of tools used in my projects and current learning.</p></div></Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <Reveal key={group.title} delay={index * 0.06} className="skill-card"><div className="skill-card-top"><span>0{index + 1}</span><span>/{group.items.length.toString().padStart(2, '0')}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></Reveal>)}
          </div>
          <p className="skills-footnote">Skills reflect hands-on project work and current learning.</p>
        </section>

        <section className="projects-section section-divider" id="projects">
          <div className="section-wrap">
            <Reveal><div className="section-heading"><div><span className="section-number">03 /</span><p className="section-kicker">SELECTED WORK</p><h2>Things I've built.</h2></div><p className="section-note">A few ideas taken from concept to a live website.</p></div></Reveal>
            <div className="project-list">
              {liveProjects.map((project, index) => <Reveal key={project.slug} className="project-row" delay={index * 0.08}>
                <div className="project-preview"><Image src={index === 0 ? '/projects/teamforge.webp' : '/projects/trodomiles.webp'} alt={project.name + ' website preview'} fill sizes="(max-width: 760px) 100vw, 55vw" /></div>
                <div className="project-details"><div className="project-meta"><span>0{index + 1} / PROJECT</span><span className="live-label"><i /> LIVE</span></div><h3>{project.name}<span>.</span></h3><p className="project-tagline">{project.tagline}</p><p className="project-summary">{project.summary}</p><div className="project-tech">{project.stack.slice(0, 5).map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live website <ArrowUpRight size={15} /></a><a href={project.github} target="_blank" rel="noreferrer">Source code <Github size={15} /></a></div></div>
              </Reveal>)}
            </div>
          </div>
        </section>

        <section className="journey-section section-wrap section-divider" id="journey">
          <Reveal><div className="section-heading"><div><span className="section-number">04 /</span><p className="section-kicker">THE JOURNEY SO FAR</p><h2>Learning through doing.</h2></div><p className="section-note">Education, participation and the steps that keep me moving forward.</p></div></Reveal>
          <div className="timeline">{journey.map((item, index) => <Reveal key={item.title} delay={index * 0.06} className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">{item.date}</div><div><h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p className="timeline-detail">{item.detail}</p></div></Reveal>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <Reveal><span className="section-number">05 / CONTACT</span><h2>Have something<br /><span>in mind?</span></h2><p className="contact-lead">I'm always glad to connect with people who enjoy building, learning and sharing ideas.</p></Reveal>
            <div className="contact-grid">
              <Reveal className="contact-aside"><a href={'mailto:' + site.email}><Mail size={18} /><span>{site.email}</span><ArrowUpRight size={15} /></a><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span>Connect on LinkedIn</span><ArrowUpRight size={15} /></a><a href={site.github} target="_blank" rel="noreferrer"><Github size={18} /><span>Explore GitHub</span><ArrowUpRight size={15} /></a></Reveal>
              <Reveal delay={0.1}><form className="contact-form" onSubmit={submit} noValidate>
                <label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" autoComplete="name" required /></label>
                <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" autoComplete="email" required /></label>
                <label>Message<textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me what you're thinking..." required /></label>
                <button className="button button-light" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send message'} {sending ? <span className="send-spinner" /> : <Send size={15} />}</button>
                {status.kind !== 'idle' && <p className={'form-status ' + status.kind} role="status">{status.kind === 'success' && <CheckCircle2 size={16} />}{status.message}</p>}
              </form></Reveal>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#home">manmohan<span>.</span></a><span>DESIGNED WITH CLARITY · BUILT WITH CODE</span><span>© {new Date().getFullYear()} MAN MOHAN SINGH</span></footer>
    </div>
  );
}
