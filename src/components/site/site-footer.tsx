import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "./social-icons";
import { SiteLogo } from "./site-logo";
import { siteLinks } from "./site-links";
import type {SiteSettings} from "@/sanity/lib/types";

export function SiteFooter({settings}: {settings: SiteSettings | null}) {
  const churchName = settings?.churchName || "Buffalo Myanmar Indigenous Christian Fellowship";
  const address = settings?.address;
  const addressLines = address?.street && address?.city && address?.state && address?.postalCode
    ? [address.street, `${address.city}, ${address.state} ${address.postalCode}`]
    : ["60 Hertel Avenue", "Buffalo, NY 14207"];
  const instagramUrl = settings?.instagramUrl || "https://www.instagram.com/bmicfyouth/";
  const facebookUrl = settings?.facebookUrl || "https://www.facebook.com/p/BMICF-Youth-61573003672457/";
  return (
    <footer className="bg-site-primary py-12 text-white md:py-16">
      <div className="site-container grid gap-10 md:grid-cols-3 md:gap-8">
        <div className="space-y-4">
          <SiteLogo footer logo={settings?.logo} />
          <p className="max-w-xs font-heading text-lg font-bold">{churchName}</p>
          <address className="not-italic text-sm text-neutral-300">{addressLines[0]}<br />{addressLines[1]}</address>
          {settings?.phone && <a className="block text-sm text-neutral-300 hover:underline" href={`tel:${settings.phone}`}>{settings.phone}</a>}
          {settings?.email && <a className="block text-sm text-neutral-300 hover:underline" href={`mailto:${settings.email}`}>{settings.email}</a>}
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm">
          <h2 className="font-heading font-bold">Explore</h2>
          {[...siteLinks, { href: "/giving", label: "Giving" }].map(({ href, label }) => <Link key={href} href={href} className="rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">{label}</Link>)}
        </nav>
        <div className="flex flex-col items-start gap-3 text-sm">
          <h2 className="font-heading font-bold">Connect</h2>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Instagram (opens in a new tab)" className="inline-flex items-center gap-2 rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><InstagramIcon />Instagram</a>
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Facebook (opens in a new tab)" className="inline-flex items-center gap-2 rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><FacebookIcon />Facebook</a>
        </div>
      </div>
      <div className="site-container mt-12 border-t border-white/20 pt-6 text-sm text-neutral-300">© {new Date().getFullYear()} {churchName}</div>
    </footer>
  );
}
