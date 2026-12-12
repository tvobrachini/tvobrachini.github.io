import React from 'react';
import { skills } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export const Capabilities: React.FC = () => (
  <section id="capabilities" className="space-y-16" aria-labelledby="expertise-heading">
    <SectionHeader id="expertise-heading" title="Expertise" note="Frameworks are audit scope, not personal certifications" />
    <div className="divide-y divide-alpine-stone/60 border-y border-alpine-stone/60">
      {skills.map((group) => (
        <article key={group.title} className="grid gap-x-8 gap-y-3 py-6 print:break-inside-avoid md:grid-cols-[14rem_1fr]">
          <h3 className="font-serif text-lg font-bold text-alpine-crepe">{group.title}</h3>
          <div>
            <p className="leading-relaxed text-alpine-cloud">{group.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${group.title} keywords`}>
              {group.skills.map((skill) => (
                <li key={skill} className="border border-alpine-stone bg-alpine-basalt px-2.5 py-1 text-xs text-alpine-cloud">{skill}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  </section>
);
