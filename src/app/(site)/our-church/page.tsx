import Link from 'next/link';
import {SanityImage} from '@/components/site/sanity-image';
import {getOurChurch} from '@/sanity/lib/data';
import welcomeGroupPhoto from '../../../../public/images/welcome group.png';

const defaultBeliefs = [
  {title: 'Faith in Christ', description: 'We place our trust in Jesus Christ.'},
  {title: 'Scripture and Prayer', description: "We grow through God's Word and prayer."},
  {title: 'Love and Service', description: 'We care for one another and our community.'},
];

export default async function OurChurchPage() {
  const church = await getOurChurch();
  const beliefs = church?.beliefCards?.length ? church.beliefCards : defaultBeliefs;

  return (
    <>
      <section className="site-section bg-site-primary text-white" aria-labelledby="church-title">
        <div className="site-container">
          <h1 id="church-title" className="site-display">{church?.heroHeading || 'Our Church'}</h1>
          <p className="mt-4 max-w-2xl text-[#D4D4D4]">{church?.heroIntroduction || 'A home for faith, worship and fellowship in Buffalo.'}</p>
        </div>
      </section>

      <section className="site-section bg-white" aria-labelledby="story-title">
        <div className="site-container">
          <div className="grid items-center gap-[var(--site-gap)] md:grid-cols-2 md:gap-12">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-site-alternate md:aspect-[5/4]">
              <SanityImage image={church?.historyImage || church?.heroImage} fallback="/images/church%20exterior%20color.jpeg" fallbackAlt="Exterior of the church building on Hertel Avenue" width={1200} height={900} sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover object-top" fallbackClassName="h-full w-full object-cover object-[center_70%]" priority />
            </div>
            <div>
              <h2 id="story-title" className="site-heading">Our Story</h2>
              <p className="mt-5 max-w-xl whitespace-pre-line leading-relaxed text-site-muted">{church?.history || 'BMICF began as a small gathering of Myanmar Christian believers in Buffalo. The fellowship grew through home worship and the support of local churches, including Kenmore Baptist and RiverRock Church. Today, we gather at our church on Hertel Avenue, continuing to serve God and one another.'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section bg-site-alternate" aria-labelledby="mission-vision-title">
        <div className="site-container">
          <h2 id="mission-vision-title" className="site-heading">Our Mission &amp; Vision</h2>
          <div className="site-gap mt-8 grid md:grid-cols-2">
            <article className="rounded-xl border border-site-border bg-white p-6 md:p-8">
              <h3 className="site-card-heading">Our Mission</h3>
              <p className="mt-4 leading-relaxed text-site-muted">{church?.mission || 'To share the love of Christ, nurture faith through worship and Scripture, and serve our neighbors with compassion.'}</p>
            </article>
            <article className="rounded-xl border border-site-border bg-white p-6 md:p-8">
              <h3 className="site-card-heading">Our Vision</h3>
              <p className="mt-4 leading-relaxed text-site-muted">{church?.vision || 'To be a Christ-centered community where every generation can grow in faith, belong, and serve together.'}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="site-section bg-white" aria-labelledby="beliefs-title">
        <div className="site-container">
          <h2 id="beliefs-title" className="site-heading">What We Believe</h2>
          <p className="mt-4 max-w-3xl whitespace-pre-line leading-relaxed text-site-muted">{church?.beliefs || 'Our faith is centered on Jesus Christ and shaped by Scripture, prayer, worship and fellowship. We seek to live out our faith through love, service and unity.'}</p>
          <div className="site-gap mt-8 grid md:grid-cols-3">
            {beliefs.map((belief, index) => (
              <article key={'_key' in belief ? belief._key : index} className="rounded-xl border border-site-border bg-site-alternate p-6">
                <h3 className="font-heading text-xl font-semibold">{belief.title}</h3>
                <p className="mt-3 leading-relaxed text-site-muted">{belief.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section bg-site-alternate" aria-labelledby="generations-title">
        <div className="site-container grid items-center gap-[var(--site-gap)] md:grid-cols-2 md:gap-12">
          <div>
            <h2 id="generations-title" className="site-heading">{church?.generationsHeading || 'One Church, Many Generations'}</h2>
            <p className="mt-5 max-w-xl whitespace-pre-line leading-relaxed text-site-muted">{church?.generationsDescription || 'From children learning about God to our youth and families gathering in fellowship, we welcome everyone into our church family.'}</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-site-border md:aspect-[5/4]">
            <SanityImage image={church?.generationsImage} fallback={welcomeGroupPhoto} fallbackAlt="BMICF church family gathered outdoors" width={1200} height={900} sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="site-section bg-site-cta" aria-labelledby="church-join-title">
        <div className="site-container">
          <h2 id="church-join-title" className="site-heading">{church?.joinHeading || 'Come worship with us'}</h2>
          <p className="mt-4 max-w-xl text-site-muted">{church?.joinDescription || 'We would love to welcome you this Sunday.'}</p>
          <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center rounded-sm bg-site-primary px-5 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2">Plan Your Visit</Link>
        </div>
      </section>
    </>
  );
}
