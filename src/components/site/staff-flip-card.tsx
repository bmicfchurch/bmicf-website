'use client';

import {useId, useRef, useState, type ReactNode} from 'react';

type Props = {
  name: string;
  role?: string | null;
  biography: string;
  portrait: ReactNode;
};

export function StaffFlipCard({name, role, biography, portrait}: Props) {
  const [flipped, setFlipped] = useState(false);
  const backId = useId();
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  function showBiography() {
    setFlipped(true);
    requestAnimationFrame(() => backButton.current?.focus());
  }

  function showPortrait() {
    setFlipped(false);
    requestAnimationFrame(() => frontButton.current?.focus());
  }

  return (
    <article className="staff-card [perspective:1200px]" onKeyDown={(event) => {
      if (flipped && event.key === 'Escape') {
        event.stopPropagation();
        showPortrait();
      }
    }}>
      <div className={`relative h-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
        <div aria-hidden={flipped} inert={flipped} className="relative h-full overflow-hidden rounded-xl border border-site-border bg-white [backface-visibility:hidden]">
          {portrait}
          <div className="min-h-24 p-3">
            <h3 className="font-heading text-base font-semibold leading-snug">{name}</h3>
            {role && <p className="mt-1 text-xs leading-snug text-site-muted">{role}</p>}
            <p className="mt-2 text-xs font-semibold text-site-primary">About Me <span aria-hidden="true">↗</span></p>
          </div>
          <button ref={frontButton} type="button" aria-label={`Read about ${name}`} aria-expanded={flipped} aria-controls={backId} onClick={showBiography} className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-primary" />
        </div>
        <div id={backId} aria-hidden={!flipped} inert={!flipped} className="absolute inset-0 flex flex-col overflow-hidden rounded-xl border border-site-border bg-white p-3 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <h3 className="font-heading text-base font-semibold leading-snug">{name}</h3>
          {role && <p className="mt-1 text-xs leading-snug text-site-muted">{role}</p>}
          <div tabIndex={flipped ? 0 : -1} aria-label={`${name} biography`} className="my-3 min-h-0 flex-1 overflow-y-auto whitespace-pre-line pr-1 text-xs leading-relaxed text-site-muted focus-visible:outline-2 focus-visible:outline-offset-2">
            {biography}
          </div>
          <button ref={backButton} type="button" onClick={showPortrait} className="min-h-10 self-start rounded-sm border border-site-primary px-3 font-heading text-xs font-semibold text-site-primary hover:bg-site-alternate focus-visible:outline-2 focus-visible:outline-offset-2">
            Return to Portrait
          </button>
        </div>
      </div>
    </article>
  );
}
