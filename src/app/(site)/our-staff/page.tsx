import Link from 'next/link';
import {ChevronDown} from 'lucide-react';
import {StaffCard} from '@/components/site/staff-card';
import {resolveStaffProfiles} from '@/components/site/staff-fallbacks';
import {getStaffMembers, getStaffRoster} from '@/sanity/lib/data';
import type {StaffGroup} from '@/sanity/lib/types';

const groups: {id: StaffGroup; title: string; background: string}[] = [
  {id: 'churchLeaders', title: 'Church Leaders', background: 'bg-white'},
  {id: 'youthLeaders', title: 'Youth Leaders', background: 'bg-site-alternate'},
  {id: 'sundaySchoolStaff', title: 'Sunday School Staff', background: 'bg-white'},
];

export default async function OurStaffPage() {
  const [cmsStaff, roster] = await Promise.all([getStaffMembers(), getStaffRoster()]);
  const staff = resolveStaffProfiles(cmsStaff, roster);

  return (
    <>
      <section className="site-section bg-site-primary text-white" aria-labelledby="staff-title">
        <div className="site-container">
          <h1 id="staff-title" className="site-display">Our Staff</h1>
          <p className="mt-4 max-w-2xl text-[#D4D4D4]">Meet the people who serve our church community.</p>
        </div>
      </section>

      {groups.map((group) => {
        const members = staff
          .filter((person) => person.group === group.id)
          .sort((a, b) => (a.displayOrder ?? Number.MAX_SAFE_INTEGER) - (b.displayOrder ?? Number.MAX_SAFE_INTEGER) || a.name.localeCompare(b.name));
        if (!members.length) return null;

        return (
          <section key={group.id} className={group.background} aria-labelledby={`${group.id}-title`}>
            <details className="group" open={group.id === 'churchLeaders'}>
              <summary className="cursor-pointer list-none py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-primary md:py-8 [&::-webkit-details-marker]:hidden">
                <h2 id={`${group.id}-title`} className="site-container site-heading flex items-center justify-between gap-4">
                  {group.title}
                  <ChevronDown aria-hidden="true" className="size-6 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                </h2>
              </summary>
              <div className="site-container pb-12 md:pb-16">
                <div className="site-gap flex flex-wrap justify-center xl:gap-4">
                  {members.map((person) => <StaffCard key={person._id} staff={person} />)}
                </div>
              </div>
            </details>
          </section>
        );
      })}

      <section className="site-section bg-site-cta" aria-labelledby="staff-contact-title">
        <div className="site-container">
          <h2 id="staff-contact-title" className="site-heading">Get in Touch</h2>
          <p className="mt-4 max-w-xl text-site-muted">We would love to hear from you</p>
          <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center rounded-sm bg-site-primary px-5 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
