import 'server-only';

import {client} from './client';
import {fetchPublished as withFallback} from './fetch-published';
import {currentAnnouncement, groupEvents} from './filters';
import {announcementsQuery, eventBySlugQuery, eventsQuery, givingQuery, homepageQuery, ministriesQuery, ourChurchQuery, siteSettingsQuery, staffMembersQuery, staffRosterQuery} from './queries';
import type {Announcement, Event, Giving, Homepage, Ministry, OurChurch, SiteSettings, StaffMember, StaffRoster} from './types';

const revalidate = 60;

async function fetchPublished<T>(label: string, query: string, fallback: T): Promise<T> {
  return withFallback(label, query, fallback, (source) => client.fetch<T | null>(source, {}, {perspective: 'published', next: {revalidate}}));
}

export const getSiteSettings = () => fetchPublished<SiteSettings | null>('siteSettings', siteSettingsQuery, null);
export const getHomepage = () => fetchPublished<Homepage | null>('homepage', homepageQuery, null);
export const getOurChurch = () => fetchPublished<OurChurch | null>('ourChurch', ourChurchQuery, null);
export const getStaffRoster = () => fetchPublished<StaffRoster | null>('staffRoster', staffRosterQuery, null);
export const getStaffMembers = () => fetchPublished<StaffMember[]>('staffMembers', staffMembersQuery, []);
export const getMinistries = () => fetchPublished<Ministry[]>('ministries', ministriesQuery, []);
export const getEvents = () => fetchPublished<Event[]>('events', eventsQuery, []);
export const getEventBySlug = (slug: string) => withFallback<Event | null>(
  'event', eventBySlugQuery, null,
  (source) => client.fetch<Event | null>(source, {slug}, {perspective: 'published', next: {revalidate}}),
);
export const getAnnouncements = () => fetchPublished<Announcement[]>('announcements', announcementsQuery, []);
export const getGiving = () => fetchPublished<Giving | null>('giving', givingQuery, null);

export async function getEventGroups(now = new Date()) {
  return groupEvents(await getEvents(), now);
}

export async function getCurrentAnnouncement(now = new Date()) {
  return currentAnnouncement(await getAnnouncements(), now);
}
