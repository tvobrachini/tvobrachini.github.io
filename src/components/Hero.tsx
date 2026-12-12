import React from 'react';
import { FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const primaryCtaClass =
  'inline-flex min-h-11 items-center gap-2 border border-alpine-crepe bg-alpine-crepe px-5 py-3 font-semibold text-alpine-obsidian shadow-sm transition-colors hover:bg-transparent hover:text-alpine-crepe';
const secondaryCtaClass =
  'inline-flex min-h-11 items-center border border-alpine-moss px-5 py-3 text-alpine-crepe transition-colors hover:bg-alpine-moss/20';
const textCtaClass =
  'inline-flex min-h-11 items-center border border-alpine-stone px-5 py-3 text-alpine-cloud transition-colors hover:border-alpine-crepe hover:text-alpine-crepe';

export const Hero: React.FC = () => (
  <section id="executive-summary" className="relative" aria-labelledby="hero-name">
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
      <div className="flex-1 space-y-7">
        <p className="text-sm font-medium tracking-wide text-alpine-moss">{personalInfo.eyebrow}</p>
        <div className="space-y-4">
          <h1 id="hero-name" className="text-5xl font-serif font-bold leading-[1.05] tracking-tight text-alpine-crepe md:text-6xl lg:text-7xl">
            {personalInfo.displayName}
          </h1>
          <h2 className="max-w-3xl text-2xl font-serif italic leading-snug text-alpine-slate md:text-3xl">
            {personalInfo.headline}
          </h2>
        </div>
        <div className="border-l-2 border-alpine-moss pl-6 sm:pl-8">
          <p className="max-w-2xl text-lg leading-relaxed text-alpine-crepe/90 md:text-xl">{personalInfo.lead}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-alpine-cloud">{personalInfo.availability}</p>
          <p className="mt-4 text-sm text-alpine-cloud">
            {personalInfo.location} · {personalInfo.languages}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2 text-sm print:hidden">
          <a href={personalInfo.cvEnUrl} target="_blank" rel="noreferrer" className={primaryCtaClass} title="Download English CV (PDF)">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>CV in English (PDF)</span>
          </a>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className={secondaryCtaClass}>LinkedIn</a>
          <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className={textCtaClass}>GitHub</a>
          <a href="#contact" className={textCtaClass}>Contact</a>
        </div>
        <p className="hidden font-mono text-xs text-black print:block">
          {[personalInfo.displayName, personalInfo.location, ...[personalInfo.linkedinUrl, personalInfo.githubUrl, personalInfo.siteUrl].map((url) => url.replace(/^https:\/\/(www\.)?/, ''))].join(' | ')}
        </p>
      </div>
      <div className="relative w-32 shrink-0 self-start sm:w-40 xl:w-56">
        <div className="absolute inset-0 translate-x-3 translate-y-3 border border-alpine-stone bg-alpine-moss opacity-30" />
        <img src={personalInfo.profileImage} alt={personalInfo.name} width={224} height={224} loading="eager" decoding="async" className="relative aspect-square w-full border border-alpine-stone object-cover opacity-90 brightness-90 saturate-[0.85]" />
      </div>
    </div>
    <ul aria-label="Profile highlights" className="mt-12 grid gap-px border border-alpine-stone bg-alpine-stone sm:grid-cols-2 lg:grid-cols-4">
      {personalInfo.proofStrip.map((item) => (
        <li key={item} className="bg-alpine-basalt px-4 py-4 text-sm leading-relaxed text-alpine-cloud">{item}</li>
      ))}
    </ul>
  </section>
);
