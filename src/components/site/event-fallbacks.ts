import type {Event} from '@/sanity/lib/types';

export type EventWithFallback = Event & {fallbackImage?: string; fallbackAlt?: string};

export const annualEventFallbacks: EventWithFallback[] = [
  {_id: 'local-summer-camp', title: 'Summer Camp', slug: {current: 'summer-camp'}, classification: 'annual', fallbackImage: '/images/camp.jpeg', fallbackAlt: 'BMICF youth sharing a meal at camp'},
  {_id: 'local-food-fair', title: 'Food Fair Fundraiser', slug: {current: 'food-fair-fundraiser'}, classification: 'annual', fallbackImage: '/images/food%20fair.png', fallbackAlt: 'Volunteers preparing food at a BMICF fundraiser'},
];

export function withAnnualFallback(event: Event): EventWithFallback {
  const local = annualEventFallbacks.find((item) => item.slug?.current === event.slug?.current || item.title.toLowerCase() === event.title.toLowerCase());
  return {...event, fallbackImage: local?.fallbackImage, fallbackAlt: local?.fallbackAlt};
}

export function annualEventsWithFallback(events: Event[]): EventWithFallback[] {
  const published = events.map(withAnnualFallback);
  const missing = annualEventFallbacks.filter((local) => !published.some((event) => event.slug?.current === local.slug?.current || event.title.toLowerCase() === local.title.toLowerCase()));
  return [...published, ...missing];
}
