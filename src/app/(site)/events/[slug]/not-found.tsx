import Link from 'next/link';

export default function EventNotFound() {
  return (
    <section className="site-section bg-white">
      <div className="site-container">
        <h1 className="site-display">Event not found</h1>
        <p className="mt-4 max-w-xl text-site-muted">This event is not available.</p>
        <Link href="/events" className="mt-7 inline-flex min-h-11 items-center rounded-sm bg-site-primary px-5 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2">Back to Events</Link>
      </div>
    </section>
  );
}
