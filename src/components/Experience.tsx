import React from 'react';
import { experiences, foundationalRoles, formatDuration } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ExternalAnchor } from './ExternalAnchor';

const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

const formatPeriod = (startDate: Date, endDate?: Date) =>
  `${formatMonth(startDate)} - ${endDate ? formatMonth(endDate) : 'Present'} (${formatDuration(startDate, endDate)})`;

const BulletList: React.FC<{ bullets: string[] }> = ({ bullets }) => (
  <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 leading-relaxed text-alpine-cloud">
    {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
  </ul>
);

export const Experience: React.FC = () => (
  <section id="professional-experience" className="space-y-16">
    <SectionHeader title="Professional Experience" note="IT audit since 2015" />
    <div className="relative space-y-16 border-l border-alpine-stone pl-6 md:pl-10">
      {experiences.map((exp) => {
        const companyStart = exp.roles[exp.roles.length - 1].startDate;
        const companyEnd = exp.roles[0].endDate;
        const multiRole = exp.roles.length > 1;
        return (
          <article key={exp.company} className="relative print:break-inside-avoid">
            <div className="absolute left-[-30px] top-2.5 h-3 w-3 border-2 bg-alpine-obsidian md:left-[-46px]" style={{ borderColor: exp.dotColor }} aria-hidden="true" />
            <div className="mb-2 flex flex-col gap-x-4 gap-y-2 lg:flex-row lg:items-baseline lg:justify-between">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-serif font-bold text-alpine-crepe">
                <ExternalAnchor href={exp.companyUrl} iconClassName="h-3.5 w-3.5"><span>{exp.company}</span></ExternalAnchor>
                <span className="rounded-sm bg-alpine-stone/50 px-2 py-0.5 font-sans text-xs font-normal text-alpine-cloud">{exp.badge}</span>
              </h3>
              <p className="font-mono text-xs font-bold uppercase tracking-widest sm:whitespace-nowrap" style={{ color: exp.dotColor }}>
                {formatPeriod(companyStart, companyEnd)}
              </p>
            </div>
            <ol className={multiRole ? 'mt-6 space-y-3 border-l border-alpine-stone/60 pl-5' : undefined}>
              {exp.roles.map((role) => (
                <li key={role.title}>
                  <div className="flex flex-col gap-x-4 gap-y-1 lg:flex-row lg:items-baseline lg:justify-between">
                    <h4 className="font-sans font-bold tracking-wide text-alpine-slate">{role.title}</h4>
                    {multiRole && (
                      <p className="font-mono text-xs uppercase tracking-widest text-alpine-cloud sm:whitespace-nowrap">
                        {formatPeriod(role.startDate, role.endDate)}
                      </p>
                    )}
                  </div>
                  {role.bullets && <BulletList bullets={role.bullets} />}
                </li>
              ))}
            </ol>
            {exp.bullets && <BulletList bullets={exp.bullets} />}
          </article>
        );
      })}
      <article className="relative mt-12 border-t border-alpine-stone/50 pt-8">
        <div className="absolute left-[-24px] top-14 w-6 border-b border-alpine-stone/50 md:left-[-40px]" aria-hidden="true" />
        <div className="pt-2">
          <h3 className="mb-4 font-serif text-lg font-bold text-alpine-crepe">Foundational Engineering (2011–2015)</h3>
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-alpine-cloud/80">
            <p>Before moving into IT audit, I worked in software development:</p>
            <ul className="space-y-3">
              {foundationalRoles.map((role) => (
                <li key={`${role.company}-${role.title}`} className="flex items-start">
                  <span className="mr-2 font-mono text-alpine-moss" aria-hidden="true">›</span>
                  <span><strong className="font-medium text-alpine-crepe">{role.title}</strong> at {role.company} ({role.period}){role.details && `. ${role.details}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
);
