import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';
import {EventNotice} from '@/components/site/event-card';
import {annualEventFallbacks, withAnnualFallback} from '@/components/site/event-fallbacks';
import {SanityImage} from '@/components/site/sanity-image';
import {getEventBySlug} from '@/sanity/lib/data';
import {formatChurchDate, formatChurchTimeRange} from '@/sanity/lib/filters';

export default async function EventDetailPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const cmsEvent = await getEventBySlug(slug);
  const event = cmsEvent ? withAnnualFallback(cmsEvent) : annualEventFallbacks.find((item) => item.slug?.current === slug);
  if (!event) notFound();

  const gallery = (event.gallery || []).filter((image) => image?.asset?._ref || image?.asset?._id);
  const hasCover = Boolean(event.coverImage?.asset || event.fallbackImage);

  return (
    <>
      <section className="site-section bg-site-primary text-white" aria-labelledby="event-title">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#D4D4D4]"><Link href="/events" className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">Events</Link> / {event.title}</nav>
          <h1 id="event-title" className="site-display max-w-5xl">{event.title}</h1>
          <p className="mt-4 text-[#D4D4D4]">{event.startAt ? `${formatChurchDate(event.startAt)} · ${formatChurchTimeRange(event.startAt, event.endAt)}` : 'Dates to be announced'}</p>
        </div>
      </section>

      <article className="site-section bg-white">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] lg:items-start lg:gap-12">
            <div>
              {hasCover && <div className="aspect-[16/9] overflow-hidden rounded-xl bg-site-alternate"><SanityImage image={event.coverImage} fallback={event.fallbackImage} fallbackAlt={event.fallbackAlt} width={1200} height={675} sizes="(max-width: 1023px) 100vw, 65vw" className="h-full w-full object-cover" priority /></div>}
              {event.description && <section className={hasCover ? 'mt-8' : ''} aria-labelledby="about-event-title">
                <h2 id="about-event-title" className="site-heading">About This Event</h2>
                <p className="mt-5 whitespace-pre-line leading-relaxed text-site-muted">{event.description}</p>
              </section>}
              {event.whatToExpect && <section className="mt-8" aria-labelledby="expect-title">
                <h2 id="expect-title" className="font-heading text-2xl font-bold">What to Expect</h2>
                <p className="mt-4 whitespace-pre-line leading-relaxed text-site-muted">{event.whatToExpect}</p>
              </section>}
            </div>
            <aside className="rounded-xl bg-site-alternate p-6" aria-labelledby="event-details-title">
              <h2 id="event-details-title" className="font-heading text-xl font-bold">Event Details</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div><dt className="font-semibold text-site-muted">Date &amp; time</dt><dd className="mt-1">{event.startAt ? `${formatChurchDate(event.startAt)} · ${formatChurchTimeRange(event.startAt, event.endAt)}` : 'To be announced'}</dd></div>
                {event.location && <div><dt className="font-semibold text-site-muted">Location</dt><dd className="mt-1">{event.location}</dd></div>}
              </dl>
              {(event.status === 'cancelled' || event.status === 'rescheduled') && <div className="mt-5"><EventNotice event={event} /></div>}
              <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center rounded-sm border border-site-primary bg-white px-4 font-heading text-sm font-semibold hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2">Contact Us</Link>
            </aside>
          </div>
          <Link href="/events" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm border border-site-primary px-4 font-heading text-sm font-semibold hover:bg-site-alternate focus-visible:outline-2 focus-visible:outline-offset-2"><ArrowLeft aria-hidden="true" className="size-4" />Back to Events</Link>
        </div>
      </article>

      {gallery.length > 0 && <section className="site-section bg-site-alternate" aria-labelledby="gallery-title">
        <div className="site-container">
          <h2 id="gallery-title" className="site-heading">Event Photos</h2>
          <div className="site-gap mt-8 grid sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image, index) => <div key={index} className="aspect-[4/3] overflow-hidden rounded-xl bg-site-border"><SanityImage image={image} width={800} height={600} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="h-full w-full object-cover" /></div>)}
          </div>
        </div>
      </section>}
    </>
  );
}
