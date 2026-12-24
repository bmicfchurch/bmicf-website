"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SiteLogo } from "./site-logo";
import { siteLinks } from "./site-links";
import type {CmsImage} from "@/sanity/lib/types";

export function SiteHeader({churchName, logo}: {churchName?: string; logo?: CmsImage}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-site-border bg-white text-site-primary">
      <div className="site-container flex min-h-20 items-center justify-between gap-3">
        <SiteLogo churchName={churchName} logo={logo} />
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {siteLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="rounded-sm font-heading text-sm font-semibold underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:underline">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/giving" aria-current={pathname === "/giving" ? "page" : undefined} className="inline-flex min-h-11 items-center justify-center rounded-sm bg-site-primary px-4 font-heading text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
            Donate
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" aria-label="Open navigation menu" className="inline-flex size-11 items-center justify-center rounded-sm border border-site-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:hidden">
                <Menu aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(20rem,100vw)] bg-white p-6 text-site-primary" aria-describedby={undefined}>
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <nav aria-label="Mobile primary" className="mt-12 flex flex-col gap-2">
                {siteLinks.map(({ href, label }) => (
                  <SheetClose key={href} asChild>
                    <Link href={href} aria-current={pathname === href ? "page" : undefined} className="rounded-sm px-3 py-3 font-heading text-lg font-semibold hover:bg-site-alternate focus-visible:outline-2 aria-[current=page]:bg-site-alternate" onClick={() => setOpen(false)}>
                      {label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
