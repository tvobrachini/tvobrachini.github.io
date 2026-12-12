import React from 'react';

interface SectionHeaderProps {
  title: string;
  note?: string;
  id?: string;
}

// The note wraps on narrow screens; a nowrap note once pushed the page wider than a phone.
export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, note, id }) => (
  <div className="flex flex-col gap-x-6 gap-y-2 border-b border-alpine-stone pb-4 md:flex-row md:items-baseline md:justify-between">
    <h2 id={id} className="text-3xl font-serif font-bold text-alpine-crepe">{title}</h2>
    {note && <p className="text-sm text-alpine-cloud md:max-w-md md:text-right">{note}</p>}
  </div>
);
