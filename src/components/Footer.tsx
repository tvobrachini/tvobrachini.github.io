import React from 'react';
import { personalInfo } from '../data/portfolio';

export const Footer: React.FC = () => (
  <footer className="mt-20 border-t border-alpine-stone bg-alpine-basalt pb-24 pt-12 print:border-t-2 print:border-black print:bg-transparent print:py-6">
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
      <p className="text-sm text-alpine-cloud">© {new Date().getFullYear()} {personalInfo.displayName} · {personalInfo.location}</p>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2 text-sm text-alpine-cloud print:hidden">
        <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 transition-colors hover:border-alpine-moss hover:text-alpine-crepe">LinkedIn</a>
        <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 transition-colors hover:border-alpine-moss hover:text-alpine-crepe">GitHub</a>
        <a href={personalInfo.cvEnUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 transition-colors hover:border-alpine-moss hover:text-alpine-crepe">CV EN</a>
        <a href={personalInfo.cvPtUrl} target="_blank" rel="noreferrer" lang="pt-BR" hrefLang="pt-BR" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 transition-colors hover:border-alpine-moss hover:text-alpine-crepe">CV PT</a>
      </nav>
    </div>
  </footer>
);
