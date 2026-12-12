import React from 'react';
import { projectDisclaimer, strategicProjects } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ExternalAnchor } from './ExternalAnchor';

export const Projects: React.FC = () => (
  <section id="strategic-projects" className="space-y-16">
    <SectionHeader title="Open-Source Projects (Personal)" note={projectDisclaimer} />
    <div className="space-y-12">
      {strategicProjects.map((project) => (
        <article key={project.title} className="border-t border-alpine-stone pt-8 print:break-inside-avoid">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="text-2xl font-serif font-bold text-alpine-crepe">
              <ExternalAnchor href={project.repoUrl} iconClassName="h-3.5 w-3.5"><span>{project.title}</span></ExternalAnchor>
            </h3>
            <span className="text-sm text-alpine-cloud">{project.stack}</span>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed text-alpine-cloud">{project.summary}</p>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-alpine-cloud">
            {project.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-alpine-slate">{project.status}</p>
          {project.sample && (
            <figure className="mt-6 border border-alpine-stone bg-alpine-basalt print:hidden">
              <dl className="space-y-1 p-4 font-mono text-xs leading-relaxed md:p-5 md:text-sm">
                {project.sample.rows.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-x-3 md:grid-cols-[6rem_1fr]">
                    <dt className="text-alpine-cloud/70">{label}</dt>
                    <dd className="text-alpine-crepe [overflow-wrap:anywhere]">{value}</dd>
                  </div>
                ))}
              </dl>
              <figcaption className="border-t border-alpine-stone px-4 py-3 text-xs text-alpine-cloud md:px-5">
                {project.sample.caption}{' '}
                <a href={project.sample.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-alpine-stone underline-offset-4 transition-colors hover:text-alpine-crepe hover:decoration-alpine-moss">See the files</a>
              </figcaption>
            </figure>
          )}
          <div className="mt-5 flex flex-wrap gap-3 text-sm print:hidden">
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 text-alpine-cloud transition-colors hover:border-alpine-moss hover:text-alpine-crepe">Repository</a>
            <a href={project.caseStudyUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border border-alpine-stone px-4 py-2 text-alpine-cloud transition-colors hover:border-alpine-moss hover:text-alpine-crepe">Read the case study</a>
          </div>
        </article>
      ))}
    </div>
  </section>
);
