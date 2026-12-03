'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { projects, techStack } from '@/lib/data';
import { site } from '@/lib/site';

const nav = [{ label: 'About', id: 'about' }, { label: 'Stack', id: 'stack' }, { label: 'Projects', id: 'projects' }, { label: 'Contact', id: 'contact' }];
const groups = [
  { name: 'Core', items: ['Java', 'JavaScript', 'TypeScript', 'Python'] },
  { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS'] },
  { name: 'Backend & data', items: ['Node.js', 'REST APIs', 'MongoDB', 'Mongoose'] },
  { name: 'Workflow', items: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#home" className="brand" aria-label="Man Mohan Singh home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">MAN MOHAN SINGH</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(item => <a key={item.id} href={'#' + item.id}>{item.label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        <button className="mobile-menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="mobile-nav">{nav.map(item => <a key={item.id} href={'#' + item.id} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}</nav>}
    </header>
  );
}

function SectionHeading({ index, eyebrow, title, note }: { index: string; eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><div><span className="section-index">{index} /</span><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>;
}

export default function PortfolioHome() {
  const liveProjects = projects.filter(project => project.status === 'Live');
  return (
    <div className="portfolio-shell">
      <Header />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="availability"><span className="availability-dot" /> SOFTWARE DEVELOPER IN THE MAKING <span className="availability-line" /></div>
              <p className="hero-kicker">HELLO, I’M MAN MOHAN SINGH</p>
              <h1>I turn ideas<br/>into <span>useful software.</span></h1>
              <p className="hero-description">Computer Science student and developer focused on building thoughtful web products, learning how systems work, and solving real problems with code.</p>
              <div className="hero-actions"><a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={17}/></a><a href={site.resume} target="_blank" rel="noreferrer" className="button-quiet">View résumé <ArrowUpRight size={15}/></a></div>
              <div className="hero-socials"><a href={site.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={'mailto:' + site.email}><Mail size={16}/> Email</a></div>
            </div>
            <div className="hero-visual">
              <div className="visual-topline"><span>DEVELOPER / PROFILE.TS</span><span>01 — 04</span></div>
              <div className="editor-window">
                <div className="editor-bar"><div className="window-dots"><i/><i/><i/></div><span>man-mohan.ts</span><span className="editor-language">TYPESCRIPT</span></div>
                <div className="editor-content">
                  <div className="code-line"><span className="line-no">01</span><span><b className="code-purple">const</b> <b className="code-blue">developer</b> = {'{'}</span></div>
                  <div className="code-line"><span className="line-no">02</span><span className="indent"><em>name</em>: <strong>'Man Mohan Singh'</strong>,</span></div>
                  <div className="code-line"><span className="line-no">03</span><span className="indent"><em>focus</em>: <strong>'Full-stack development'</strong>,</span></div>
                  <div className="code-line"><span className="line-no">04</span><span className="indent"><em>education</em>: <strong>'B.Tech · CSE'</strong>,</span></div>
                  <div className="code-line"><span className="line-no">05</span><span className="indent"><em>university</em>: <strong>'Medi-Caps University'</strong>,</span></div>
                  <div className="code-line"><span className="line-no">06</span><span className="indent"><em>building</em>: [</span></div>
                  <div className="code-line"><span className="line-no">07</span><span className="indent-2"><strong>'TeamForge'</strong>,</span></div>
                  <div className="code-line"><span className="line-no">08</span><span className="indent-2"><strong>'TrodoMiles'</strong></span></div>
                  <div className="code-line"><span className="line-no">09</span><span className="indent">],</span></div>
                  <div className="code-line"><span className="line-no">10</span><span>{'}'};</span></div>
                  <div className="code-line code-command"><span className="line-no">11</span><span><b className="code-purple">await</b> developer.<b className="code-blue">build</b>(); <i>// keep learning</i></span></div>
                </div>
                <div className="editor-footer"><span><span className="footer-dot"/> Ready to build</span><span>UTF-8&nbsp;&nbsp; TypeScript</span></div>
              </div>
              <div className="visual-caption"><span>BASED IN INDORE, INDIA</span><span>CURIOUS BY DEFAULT <ArrowUpRight size={12}/></span></div>
              <div className="visual-index">MM<span>.</span> / 2026</div>
            </div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></a>
          <div className="hero-bottom-rule"><span>INDEPENDENTLY BUILDING</span><span>DESIGN · ENGINEERING · ITERATION</span><span>01 — 04</span></div>
        </section>

        <section className="intro-strip" id="about">
          <div className="intro-label">A LITTLE ABOUT ME <span>— 01</span></div>
          <div className="intro-content"><h2>Curiosity gets me started.<br/><span>Engineering keeps me going.</span></h2><div><p>I’m a B.Tech Computer Science student at Medi-Caps University, Indore. I enjoy taking an idea from a rough sketch to a working product — thinking through the user experience, writing the code, and improving what I ship.</p><p>Right now, I’m strengthening my foundations in Java and DSA while building full-stack projects with the modern web stack.</p><a href="#contact" className="text-link">A little more about working together <ArrowUpRight size={15}/></a></div></div>
        </section>

        <section className="stack-section" id="stack">
          <div className="content-wrap"><SectionHeading index="02" eyebrow="TOOLS I WORK WITH" title="My toolkit." note="A practical set of technologies I use in projects and continue to develop through hands-on learning."/>
            <div className="stack-grid">{groups.map((group, i) => <div className="stack-card" key={group.name}><div className="stack-card-top"><span>0{i+1}</span><Code2 size={17}/></div><h3>{group.name}</h3><div className="stack-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
            <p className="stack-footnote"><span className="tiny-square"/> Skills reflect hands-on project work and current learning — not self-assigned proficiency scores.</p>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="content-wrap"><SectionHeading index="03" eyebrow="SELECTED WORK" title="Things I’ve built." note="A couple of ideas taken beyond the editor — designed, developed and deployed."/>
            <div className="project-list">{liveProjects.map((project, i) => <article className="project-card" key={project.slug}>
              <div className="project-visual"><div className="project-image-frame"><Image src={i === 0 ? '/projects/teamforge.webp' : '/projects/trodomiles.webp'} alt={project.name + ' project preview'} fill sizes="(max-width: 900px) 100vw, 55vw" className="project-image" /></div><span className="project-number">0{project.number} / SELECTED PROJECT</span></div>
              <div className="project-info"><div className="project-meta"><span>{project.category}</span><span className="project-live"><i/> LIVE</span></div><h3>{project.name}<span>.</span></h3><p className="project-tagline">{project.tagline}</p><p className="project-summary">{project.summary}</p><div className="project-tech">{project.stack.slice(0, 5).map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={15}/></a><a href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> Source code</a></div></div>
            </article>)}</div>
            <div className="projects-note"><span>MORE EXPERIMENTS, MORE ITERATIONS.</span><a href={site.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14}/></a></div>
          </div>
        </section>

        <section className="focus-section">
          <div className="content-wrap focus-inner"><div><span className="section-eyebrow">CURRENTLY FOCUSED ON / 04</span><h2>Learning by<br/><span>building.</span></h2></div><div className="focus-items"><div><span>01</span><p><b>Java & problem solving</b><small>Strengthening programming fundamentals and DSA.</small></p><Check size={17}/></div><div><span>02</span><p><b>Full-stack engineering</b><small>Building reliable web applications and better backend foundations.</small></p><Check size={17}/></div><div><span>03</span><p><b>Product thinking</b><small>Making projects more useful, clear and dependable.</small></p><Check size={17}/></div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="content-wrap contact-inner"><span className="section-eyebrow">HAVE A GOOD IDEA? / 05</span><h2>Let’s make<br/><span>something meaningful.</span></h2><p>Open to connecting with developers, builders and people who enjoy turning ideas into real products.</p><a href={'mailto:' + site.email} className="contact-button">Get in touch <ArrowUpRight size={18}/></a><div className="contact-details"><a href={site.email.startsWith('mailto:') ? site.email : 'mailto:' + site.email}>{site.email}</a><span>INDORE, INDIA</span></div></div></section>
      </main>
      <footer className="site-footer"><a href="#home" className="footer-brand">MM<span>.</span></a><span>DESIGNED & BUILT WITH INTENTION.</span><div><a href={site.github} target="_blank" rel="noreferrer">GITHUB</a><a href={site.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a><span>© 2026</span></div></footer>
    </div>
  );
}
