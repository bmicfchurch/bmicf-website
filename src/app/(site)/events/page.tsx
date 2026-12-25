import {FacebookIcon, InstagramIcon} from '@/components/site/social-icons';
import {EventCard, FeaturedEvent} from '@/components/site/event-card';
import {annualEventsWithFallback, withAnnualFallback} from '@/components/site/event-fallbacks';
import {getEvents, getSiteSettings} from '@/sanity/lib/data';
import {groupEvents} from '@/sanity/lib/filters';

export default async function EventsPage() {
  const [events, settings] = await Promise.all([getEvents(), getSiteSettings()]);
  const {upcoming, annual, featured} = groupEvents(events);
  const featuredView = featured ? withAnnualFallback(featured) : null;
  const featuredUpcoming = featuredView?.classification === 'upcoming' ? featuredView : null;
  const featuredAnnual = featuredView?.classification === 'annual' ? featuredView : null;
  const annualEvents = annualEventsWithFallback(annual).filter((event) => event._id !== featuredAnnual?._id);
  const upcomingEvents = upcoming.filter((event) => event._id !== featuredUpcoming?._id);
  const instagramUrl = settings?.instagramUrl || 'https://www.instagram.com/bmicfyouth/';
  const facebookUrl = settings?.facebookUrl || 'https://www.facebook.com/p/BMICF-Youth-61573003672457/';

  return (
    <>
      <section className="site-section bg-site-primary text-white" aria-labelledby="events-title">
        <div className="site-container">
          <h1 id="events-title" className="site-display">Events</h1>
          <p className="mt-4 max-w-2xl text-[#D4D4D4]">Gather, grow and celebrate together throughout the year.</p>
        </div>
      </section>

      <section className="site-section bg-white" aria-labelledby="upcoming-title">
        <div className="site-container">
          <h2 id="upcoming-title" className="site-heading">Upcoming Events</h2>
          {featuredUpcoming && <FeaturedEvent event={featuredUpcoming} />}
          {upcomingEvents.length > 0 ? (
            <div className="site-gap mt-8 grid md:grid-cols-2 xl:grid-cols-3">
              {upcomingEvents.map((event) => <EventCard key={event._id} event={event} />)}
            </div>
          ) : !featuredUpcoming && <p className="mt-8 max-w-xl text-site-muted">No upcoming events are scheduled right now. Please check back soon.</p>}
        </div>
      </section>

      <section className="site-section bg-site-alternate" aria-labelledby="annual-title">
        <div className="site-container">
          <h2 id="annual-title" className="site-heading">Annual Events</h2>
          <p className="mt-4 max-w-2xl text-site-muted">Some of the meaningful ways we come together each year.</p>
          {featuredAnnual && <FeaturedEvent event={featuredAnnual} />}
          <div className="site-gap mt-8 grid md:grid-cols-2 xl:grid-cols-3">
            {annualEvents.map((event) => <EventCard key={event._id} event={event} />)}
          </div>
        </div>
      </section>

      <section className="site-section bg-site-cta" aria-labelledby="stay-connected-title">
        <div className="site-container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="stay-connected-title" className="site-heading">Stay Connected</h2>
            <p className="mt-4 max-w-xl text-site-muted">Follow us for church updates and upcoming events.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Instagram (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-heading font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><InstagramIcon />Instagram</a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Facebook (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-heading font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><FacebookIcon />Facebook</a>
          </div>
        </div>
      </section>
    </>
  );
}
