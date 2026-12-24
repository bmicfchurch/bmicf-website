import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "./social-icons";
import { SiteLogo } from "./site-logo";
import { siteLinks } from "./site-links";

export function SiteFooter() {
  return (
    <footer className="bg-site-primary py-12 text-white md:py-16">
      <div className="site-container grid gap-10 md:grid-cols-3 md:gap-8">
        <div className="space-y-4">
          <SiteLogo footer />
          <p className="max-w-xs font-heading text-lg font-bold">Buffalo Myanmar Indigenous Christian Fellowship</p>
          <address className="not-italic text-sm text-neutral-300">60 Hertel Avenue<br />Buffalo, NY 14207</address>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm">
          <h2 className="font-heading font-bold">Explore</h2>
          {[...siteLinks, { href: "/giving", label: "Giving" }].map(({ href, label }) => <Link key={href} href={href} className="rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">{label}</Link>)}
        </nav>
        <div className="flex flex-col items-start gap-3 text-sm">
          <h2 className="font-heading font-bold">Connect</h2>
          <a href="https://www.instagram.com/bmicfyouth/" target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Instagram (opens in a new tab)" className="inline-flex items-center gap-2 rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><InstagramIcon />Instagram</a>
          <a href="https://www.facebook.com/p/BMICF-Youth-61573003672457/" target="_blank" rel="noopener noreferrer" aria-label="BMICF Youth on Facebook (opens in a new tab)" className="inline-flex items-center gap-2 rounded-sm text-neutral-300 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"><FacebookIcon />Facebook</a>
        </div>
      </div>
      <div className="site-container mt-12 border-t border-white/20 pt-6 text-sm text-neutral-300">© {new Date().getFullYear()} Buffalo Myanmar Indigenous Christian Fellowship</div>
    </footer>
  );
}
