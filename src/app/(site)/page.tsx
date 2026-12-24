import Link from 'next/link';
import type {StaticImageData} from 'next/image';
import {SanityImage} from '@/components/site/sanity-image';
import {getHomepage, getMinistries, getSiteSettings} from '@/sanity/lib/data';
import type {CmsImage, Ministry} from '@/sanity/lib/types';
import welcomeGroupPhoto from '../../../public/images/welcome group.png';

const serviceDefaults = [
  {name: 'Sunday Worship', day: 'Sunday', start: '14:00', end: '16:00', description: 'Gather for worship, prayer, Scripture and fellowship.', photo: '/images/sunday%20worship.jpeg', alt: 'BMICF congregation worshipping together'},
  {name: 'Sunday School', day: 'Sunday', start: '14:00', end: '16:00', description: 'A welcoming space for children to learn about God and grow in faith.', photo: '/images/sunday%20school.jpeg', alt: 'Children taking part in a Nativity presentation'},
  {name: 'Youth Fellowship', day: 'Saturday', start: '18:00', end: '20:00', description: 'Connect with other young people and grow together in Christ.', photo: '/images/youth%20fellowship.jpeg', alt: 'BMICF youth fellowship group'},
] as const;

const communityDefaults = [
  {src: '/images/camp.jpeg', alt: 'BMICF youth sharing a meal at camp'},
  {src: '/images/food%20fair.png', alt: 'Volunteers preparing food at a BMICF fundraiser'},
  {src: '/images/carol.jpeg', alt: 'BMICF youth celebrating together outdoors'},
  {src: '/images/prayer.jpeg', alt: 'BMICF members praying together'},
] as const;

function displayTime(value: string) {
  const [hourText, minute] = value.split(':');
  const hour = Number(hourText);
  return `${hour % 12 || 12}${minute === '00' ? '' : `:${minute}`} ${hour < 12 ? 'AM' : 'PM'}`;
}

function serviceSchedule(service: Ministry, fallback?: (typeof serviceDefaults)[number]) {
  const day = service.dayOfWeek || fallback?.day;
  const start = service.startTime || fallback?.start;
  const end = service.endTime || fallback?.end;
  if (!day || !start || !end) return null;
  const startLabel = displayTime(start);
  const endLabel = displayTime(end);
  const startPeriod = startLabel.endsWith('AM') ? 'AM' : 'PM';
  const endPeriod = endLabel.endsWith('AM') ? 'AM' : 'PM';
  return `${day} · ${startPeriod === endPeriod ? startLabel.slice(0, -3) : startLabel}–${endLabel}`;
}

function Photo({image, fallback, alt, className = '', sizes, priority = false, cropFallback = false}: {image?: CmsImage; fallback?: string | StaticImageData; alt: string; className?: string; sizes: string; priority?: boolean; cropFallback?: boolean}) {
  return <SanityImage image={image} fallback={fallback} fallbackAlt={alt} width={1200} height={800} sizes={sizes} priority={priority} className={`h-full w-full object-cover ${className}`} fallbackClassName={`h-full w-full object-cover ${cropFallback ? 'scale-[1.26]' : ''} ${className}`} />;
}

export default async function HomePage() {
  const [homepage, ministries, settings] = await Promise.all([getHomepage(), getMinistries(), getSiteSettings()]);
  const services: Ministry[] = ministries.length ? ministries.filter((service) => service.visible) : serviceDefaults.map((item, index) => ({_id: item.name, name: item.name, displayOrder: index + 1, visible: true}));
  const gallery = homepage?.communityGallery?.length ? homepage.communityGallery : communityDefaults.map(() => null);
  const address = settings?.address?.street && settings.address.city && settings.address.state && settings.address.postalCode
    ? [settings.address.street, `${settings.address.city}, ${settings.address.state} ${settings.address.postalCode}`]
    : ['60 Hertel Avenue', 'Buffalo, NY 14207'];
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}`;

  return (
    <>
      <section aria-labelledby="home-hero-title" className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-site-primary text-white md:min-h-[620px]">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Photo image={homepage?.heroImage} fallback="/images/hero%20worship.jpg" alt="BMICF congregation worshipping together" sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="site-container py-20 md:py-28">
          <h1 id="home-hero-title" className="site-display max-w-4xl text-balance">{homepage?.heroHeading || <>Rooted in faith.<br />United in Christ.</>}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white md:text-lg">{homepage?.heroDescription || 'A community growing together in faith, worship and fellowship.'}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-sm bg-white px-5 font-heading text-sm font-bold text-site-primary hover:bg-site-alternate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Plan Your Visit</Link>
            <Link href="/our-church" className="inline-flex min-h-11 items-center rounded-sm border border-white px-5 font-heading text-sm font-bold text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Our Church</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="belong-title" className="site-section bg-white">
        <div className="site-container grid items-center gap-[var(--site-gap)] md:grid-cols-2 md:gap-12">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-site-alternate md:aspect-[5/4]">
            <Photo image={homepage?.welcomeImage} fallback={welcomeGroupPhoto} alt="BMICF church family gathered outdoors" sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="py-3 md:pl-4">
            <h2 id="belong-title" className="site-heading">{homepage?.welcomeHeading || 'A Place to Belong'}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-site-muted">{homepage?.welcomeMessage || 'Whether you are looking for a church to call home, exploring your faith, or simply visiting, we would love to welcome you into our church family.'}</p>
            <Link href="/our-church" className="mt-7 inline-flex min-h-11 items-center rounded-sm border border-site-primary px-5 font-heading text-sm font-semibold text-site-primary hover:bg-site-alternate focus-visible:outline-2 focus-visible:outline-offset-2">Get to know us</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="site-section bg-site-alternate">
        <div className="site-container">
          <h2 id="services-title" className="site-heading">Our Services</h2>
          <div className="site-gap mt-8 grid md:grid-cols-3">
            {services.map((service) => {
              const fallback = serviceDefaults.find((item) => item.name === service.name);
              const schedule = serviceSchedule(service, fallback);
              return (
                <article key={service._id} className="overflow-hidden rounded-xl border border-site-border bg-white">
                  <div className="aspect-[16/9] overflow-hidden bg-site-border">
                    <Photo image={service.photo} fallback={fallback?.photo} alt={fallback?.alt || ''} className={service.name === 'Sunday Worship' ? 'object-[center_58%]' : ''} sizes="(max-width: 767px) 100vw, 33vw" />
                  </div>
                  <div className="p-5">
                    <h3 className="site-card-heading">{service.name}</h3>
                    {schedule && <p className="mt-2 text-sm font-medium text-site-muted">{schedule}</p>}
                    {(service.description || fallback?.description) && <p className="mt-4 leading-relaxed text-site-muted">{service.description || fallback?.description}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="moments-title" className="site-section bg-white">
        <div className="site-container">
          <h2 id="moments-title" className="site-heading">Our Community in Moments</h2>
          <div className="site-gap mt-8 grid grid-cols-2 md:auto-rows-[180px] md:grid-cols-4 lg:auto-rows-[220px]">
            {communityDefaults.map((item, index) => (
              <div key={item.src} className={`aspect-square overflow-hidden rounded-xl bg-site-alternate md:aspect-auto ${index === 0 ? 'md:col-span-2 md:row-span-2' : index === 1 ? 'md:col-span-2' : ''}`}>
                <Photo image={gallery[index]} fallback={item.src} alt={item.alt} cropFallback={index === 1} sizes={index === 0 ? '(max-width: 767px) 50vw, 50vw' : '(max-width: 767px) 50vw, 25vw'} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="site-section bg-site-cta">
        <div className="site-container grid items-center gap-[var(--site-gap)] md:grid-cols-2 md:gap-12">
          <div>
            <h2 id="visit-title" className="site-heading">{homepage?.visitHeading || 'Join Us.'}</h2>
            <p className="mt-4 text-lg">{homepage?.visitDescription || 'We would love to see you this Sunday.'}</p>
            <address className="mt-5 not-italic text-site-muted">{address[0]}<br />{address[1]}</address>
            <p className="mt-4 text-site-muted">{homepage?.serviceLanguageNote || 'Sunday Services are held in Burmese, with English translation devices available.'}</p>
            <p className="mt-2 text-sm text-site-muted">{homepage?.sundaySchoolLanguageNote || 'Sunday School is conducted in English.'}</p>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center rounded-sm bg-site-primary px-5 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2">Get Directions<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <div className="aspect-square overflow-hidden rounded-xl bg-site-alternate md:aspect-[4/3]">
            <SanityImage image={homepage?.visitImage} fallback="/images/church%20exterior.jpeg" fallbackAlt="Exterior of the church building on Hertel Avenue" width={1200} height={800} sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover object-top" fallbackClassName="h-full w-full object-cover object-[center_70%]" />
          </div>
        </div>
      </section>
    </>
  );
}
