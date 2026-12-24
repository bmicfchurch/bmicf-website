import {SanityImage} from '@/components/site/sanity-image';
import {StaffFlipCard} from '@/components/site/staff-flip-card';
import type {StaffProfile} from '@/components/site/staff-fallbacks';

export function StaffCard({staff}: {staff: StaffProfile}) {
  const portrait = (
    <div className="aspect-[4/5] overflow-hidden bg-site-alternate">
      <SanityImage image={staff.portrait} fallback={staff.fallbackPortrait} fallbackAlt={`Portrait of ${staff.name}`} width={600} height={750} sizes="(max-width: 389px) 100vw, (max-width: 1279px) 50vw, 240px" className="h-full w-full origin-[center_30%] scale-[1.07] object-cover object-[center_35%]" />
    </div>
  );

  if (staff.biography?.trim()) {
    return <StaffFlipCard name={staff.name} role={staff.role} biography={staff.biography} portrait={portrait} />;
  }

  return (
    <article className="staff-card overflow-hidden rounded-xl border border-site-border bg-white">
      {portrait}
      <div className="min-h-24 p-3">
        <h3 className="font-heading text-base font-semibold leading-snug">{staff.name}</h3>
        {staff.role && <p className="mt-1 text-xs leading-snug text-site-muted">{staff.role}</p>}
      </div>
    </article>
  );
}
