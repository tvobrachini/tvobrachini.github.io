import React from 'react';
import { FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const linkClass =
  'inline-flex min-h-11 items-center gap-2 border border-alpine-stone px-5 py-3 text-sm text-alpine-cloud transition-colors hover:border-alpine-moss hover:text-alpine-crepe';

export const Contact: React.FC = () => (
  <section id="contact" className="space-y-10">
    <SectionHeader title="Contact" note={`${personalInfo.location} · English (fluent)`} />
    <div className="border border-alpine-stone bg-alpine-basalt p-6 md:p-8">
      <h3 className="font-serif text-2xl font-bold text-alpine-crepe">Start with LinkedIn or GitHub</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-alpine-cloud">{personalInfo.availability}</p>
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className={linkClass}>LinkedIn profile</a>
        <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className={linkClass}>GitHub profile</a>
        <a href={personalInfo.cvEnUrl} target="_blank" rel="noreferrer" className={linkClass}>
          <FileText className="h-4 w-4" aria-hidden="true" /> CV in English (PDF)
        </a>
        <a href={personalInfo.cvPtUrl} target="_blank" rel="noreferrer" lang="pt-BR" hrefLang="pt-BR" className={linkClass}>
          <FileText className="h-4 w-4" aria-hidden="true" /> Currículo em português (PDF)
        </a>
      </div>
    </div>
  </section>
);
