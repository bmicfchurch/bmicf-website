import Link from 'next/link';
import {CalendarDays, Clock3, MapPin, ArrowRight} from 'lucide-react';
import {SanityImage} from '@/components/site/sanity-image';
import type {EventWithFallback} from '@/components/site/event-fallbacks';
import {formatChurchDate, formatChurchTimeRange} from '@/sanity/lib/filters';
import type {Event} from '@/sanity/lib/types';

export function EventNotice({event}: {event: Event}) {
  if (event.status !== 'cancelled' && event.status !== 'rescheduled') return null;
  return (
    <p role="status" className="rounded-sm border border-site-primary px-3 py-2 text-sm font-semibold text-site-primary">
      {event.status === 'cancelled' ? 'Cancelled' : 'Rescheduled'}
      {event.scheduleChangeMessage && <span className="block mt-1 font-normal">{event.scheduleChangeMessage}</span>}
    </p>
  );
}

export function EventMeta({event}: {event: Event}) {
  return (
    <div className="space-y-2 text-sm text-site-muted">
      {event.startAt ? (
        <>
          <p className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="size-4 shrink-0" />{formatChurchDate(event.startAt)}</p>
          <p className="flex items-center gap-2"><Clock3 aria-hidden="true" className="size-4 shrink-0" />{formatChurchTimeRange(event.startAt, event.endAt)}</p>
        </>
      ) : event.classification === 'annual' ? <p>Annual event · Date to be announced</p> : null}
      {event.location && <p className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 shrink-0" />{event.location}</p>}
    </div>
  );
}

export function EventCard({event}: {event: EventWithFallback}) {
  const slug = event.slug?.current;
  return (
    <article className="overflow-hidden rounded-xl border border-site-border bg-white">
      <div className="aspect-[16/10] overflow-hidden bg-site-border">
        <SanityImage image={event.coverImage} fallback={event.fallbackImage} fallbackAlt={event.fallbackAlt} width={960} height={600} sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="h-full w-full object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <h3 className="site-card-heading">{event.title}</h3>
        <EventNotice event={event} />
        <EventMeta event={event} />
        {event.description && <p className="leading-relaxed text-site-muted">{event.description}</p>}
        {slug && <Link href={`/events/${encodeURIComponent(slug)}`} className="inline-flex min-h-11 items-center gap-2 rounded-sm font-heading text-sm font-semibold text-site-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">{event.classification === 'annual' ? 'Learn More' : 'View Event'}<ArrowRight aria-hidden="true" className="size-4" /></Link>}
      </div>
    </article>
  );
}

export function FeaturedEvent({event}: {event: EventWithFallback}) {
  const hasImage = Boolean(event.coverImage?.asset || event.fallbackImage);
  return (
    <article className="mt-8 grid overflow-hidden rounded-xl border border-site-border bg-white md:grid-cols-2">
      <div className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden bg-site-primary p-6 text-white md:min-h-80 md:p-8">
        {hasImage && <div className="absolute inset-0 -z-20"><SanityImage image={event.coverImage} fallback={event.fallbackImage} fallbackAlt="" width={1200} height={800} sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover" /></div>}
        {hasImage && <div className="absolute inset-0 -z-10 bg-black/65" />}
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/85">Featured Event</p>
        <h3 className="font-heading text-3xl font-bold md:text-4xl">{event.title}</h3>
      </div>
      <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
        <EventNotice event={event} />
        <EventMeta event={event} />
        {event.description && <p className="leading-relaxed text-site-muted">{event.description}</p>}
        {event.slug?.current && <Link href={`/events/${encodeURIComponent(event.slug.current)}`} className="inline-flex min-h-11 w-fit items-center rounded-sm bg-site-primary px-5 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2">View Event</Link>}
      </div>
    </article>
  );
}
