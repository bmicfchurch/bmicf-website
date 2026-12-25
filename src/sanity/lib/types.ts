export type CmsImage = {
  asset?: { _ref?: string; _id?: string; url?: string } | null;
  alt?: string | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  hotspot?: { x: number; y: number; height: number; width: number } | null;
} | null;

export type SiteSettings = {
  churchName?: string | null;
  logo?: CmsImage;
  address?: { street?: string | null; city?: string | null; state?: string | null; postalCode?: string | null } | null;
  phone?: string | null;
  email?: string | null;
  instagramUrl?: string | null;
  facebookUrl?: string | null;
};

export type Homepage = {
  heroHeading?: string | null; heroDescription?: string | null; heroImage?: CmsImage;
  welcomeHeading?: string | null; welcomeMessage?: string | null; welcomeImage?: CmsImage;
  communityGallery?: CmsImage[] | null; visitHeading?: string | null; visitDescription?: string | null; visitImage?: CmsImage;
  serviceLanguageNote?: string | null; sundaySchoolLanguageNote?: string | null;
};

export type OurChurch = {
  heroHeading?: string | null; heroIntroduction?: string | null; heroImage?: CmsImage;
  history?: string | null; historyImage?: CmsImage; mission?: string | null; vision?: string | null;
  beliefs?: string | null; beliefCards?: { _key: string; title?: string | null; description?: string | null }[] | null;
  generationsHeading?: string | null; generationsDescription?: string | null; generationsImage?: CmsImage;
  joinHeading?: string | null; joinDescription?: string | null; photos?: CmsImage[] | null;
};

export type StaffGroup = 'churchLeaders' | 'youthLeaders' | 'sundaySchoolStaff';

export type StaffRoster = {useCmsRoster?: boolean | null};

export type StaffMember = {
  _id: string; name: string; group?: StaffGroup | null; role?: string | null; portrait?: CmsImage;
  biography?: string | null; displayOrder?: number | null;
};

export type Ministry = {
  _id: string; name: string; description?: string | null; photo?: CmsImage;
  dayOfWeek?: string | null; startTime?: string | null; endTime?: string | null;
  displayOrder?: number | null; visible?: boolean | null;
};

export type Event = {
  _id: string; title: string; slug?: { current?: string | null } | null;
  description?: string | null; whatToExpect?: string | null; coverImage?: CmsImage; gallery?: CmsImage[] | null; location?: string | null;
  classification: 'upcoming' | 'annual'; startAt?: string | null; endAt?: string | null;
  featured?: boolean | null; status?: 'scheduled' | 'rescheduled' | 'cancelled' | null;
  scheduleChangeMessage?: string | null;
};

export type Announcement = {
  _id: string; message: string; link?: string | null; active?: boolean | null;
  startsAt?: string | null; expiresAt?: string | null; priority?: number | null;
};

export type Giving = {
  heroHeading?: string | null; heroDescription?: string | null; heroImage?: CmsImage;
  impactStories?: { _key: string; title?: string | null; description?: string | null; photo?: CmsImage }[] | null;
  waysToGive?: { _key: string; title?: string | null; description?: string | null }[] | null;
  thankYouMessage?: string | null;
};

export type EventGroups = { upcoming: Event[]; annual: Event[]; featured: Event | null };
