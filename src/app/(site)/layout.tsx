import { AnnouncementBanner } from "@/components/site/announcement-banner";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {getCurrentAnnouncement, getSiteSettings} from "@/sanity/lib/data";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, announcement] = await Promise.all([getSiteSettings(), getCurrentAnnouncement()]);
  return (
    <>
      <AnnouncementBanner announcement={announcement ? {text: announcement.message, href: announcement.link || undefined} : null} />
      <SiteHeader churchName={settings?.churchName || undefined} logo={settings?.logo} />
      <main id="main-content" className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
