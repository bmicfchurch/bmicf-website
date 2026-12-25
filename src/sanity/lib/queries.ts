const published = '!(_id in path("drafts.**"))';

export const siteSettingsQuery = `*[_id == "siteSettings" && ${published}][0]{churchName, logo, address, phone, email, instagramUrl, facebookUrl}`;
export const homepageQuery = `*[_id == "homepage" && ${published}][0]{heroHeading, heroDescription, heroImage, welcomeHeading, welcomeMessage, welcomeImage, communityGallery, visitHeading, visitDescription, visitImage, serviceLanguageNote, sundaySchoolLanguageNote}`;
export const ourChurchQuery = `*[_id == "ourChurch" && ${published}][0]{heroHeading, heroIntroduction, heroImage, history, historyImage, mission, vision, beliefs, beliefCards, generationsHeading, generationsDescription, generationsImage, joinHeading, joinDescription, photos}`;
export const staffRosterQuery = `*[_id == "staffRoster" && ${published}][0]{useCmsRoster}`;
export const staffMembersQuery = `*[_type == "staffMember" && ${published}] | order(displayOrder asc, name asc){_id, name, group, role, portrait, biography, displayOrder}`;
export const ministriesQuery = `*[_type == "ministry" && ${published}] | order(displayOrder asc, name asc){_id, name, description, photo, dayOfWeek, startTime, endTime, displayOrder, visible}`;
const eventFields = '_id, title, slug, description, whatToExpect, coverImage, gallery, location, classification, startAt, endAt, featured, status, scheduleChangeMessage';
export const eventsQuery = `*[_type == "event" && ${published}] | order(startAt asc){${eventFields}}`;
export const eventBySlugQuery = `*[_type == "event" && ${published} && slug.current == $slug][0]{${eventFields}}`;
export const announcementsQuery = `*[_type == "announcement" && ${published} && active == true] | order(priority desc, _createdAt desc){_id, message, link, active, startsAt, expiresAt, priority}`;
export const givingQuery = `*[_id == "giving" && ${published}][0]{heroHeading, heroDescription, heroImage, impactStories, waysToGive, thankYouMessage}`;
