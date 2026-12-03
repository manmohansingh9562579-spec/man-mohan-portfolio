'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Boxes, Braces, Cloud, Database, Layout, Server, Sparkles, Wrench, type LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { techGroups, techStack, type TechGroup } from '@/lib/data';

const icons: Record<TechGroup, LucideIcon> = { Languages: Braces, Frontend: Layout, Backend: Server, Database, Tools: Wrench, 'Cloud & Deployment': Cloud, 'AI / ML': Sparkles };

export default function TechStack() {
  const [selectedGroup, setSelectedGroup] = useState<TechGroup>('Languages');
  const [selected, setSelected] = useState(techStack.find((t) => t.name === 'TypeScript') ?? techStack[0]);
  const visibleTech = techStack.filter((tech) => tech.group === selectedGroup);

  const chooseGroup = (group: TechGroup) => {
    setSelectedGroup(group);
    const first = techStack.find((tech) => tech.group === group);
    if (first) setSelected(first);
  };

  return (
    <section id="skills" className="section">
      <SectionTitle eyebrow="02 / Tech stack" title="Tools I use. Things I'm learning." subtitle="Choose a category, then select a technology to see where I have actually used it. There are no skill percentages here, only what is real." />

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Technology categories">
        {techGroups.map((group) => {
          const Icon = icons[group];
          const active = selectedGroup === group;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              id={`skill-tab-${group.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
              aria-selected={active}
              aria-controls="skill-panel"
              onClick={() => chooseGroup(group)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${active ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-surface/70 text-muted hover:text-ink'}`}
            >
              <Icon size={14} /> {group}
            </button>
          );
        })}
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${selectedGroup.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`} className="flex min-h-48 flex-wrap content-start gap-2.5">
            {visibleTech.map((tech) => {
              const active = selected.name === tech.name;
              const Icon = icons[tech.group];
              return (
                <button
                  key={tech.name}
                  type="button"
                  onFocus={() => setSelected(tech)}
                  onClick={() => setSelected(tech)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${active ? 'border-accent bg-accent/10 text-ink shadow-lg shadow-accent/10' : 'border-line bg-surface/70 text-muted hover:text-ink'}`}
                >
                  <Icon size={15} /> {tech.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="card min-h-[18rem] lg:sticky lg:top-24" aria-live="polite">
            <motion.div key={selected.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
              <p className="eyebrow flex items-center gap-2"><Boxes size={14} /> {selected.group}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold">{selected.name}</h3>
              <p className="mt-3 text-sm text-muted">{selected.blurb}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="font-mono text-[11px] uppercase tracking-widest text-muted">Related project</dt><dd className="mt-1 font-medium">{selected.project}</dd></div>
                <div><dt className="font-mono text-[11px] uppercase tracking-widest text-muted">In practice</dt><dd className="mt-1 leading-relaxed text-muted">{selected.detail}</dd></div>
              </dl>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
