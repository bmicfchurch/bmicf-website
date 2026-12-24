"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export type SiteAnnouncement = { text: string; href?: string; linkLabel?: string };

export function AnnouncementBanner({ announcement }: { announcement: SiteAnnouncement | null }) {
  const [dismissed, setDismissed] = useState(false);
  if (!announcement?.text || dismissed) return null;

  return (
    <aside aria-label="Announcement" className="bg-site-alternate text-site-primary">
      <div className="site-container flex min-h-12 items-center justify-between gap-4 py-2 text-sm">
        <p>
          {announcement.text}
          {announcement.href && <Link href={announcement.href} className="ml-2 font-semibold underline underline-offset-2 focus-visible:outline-2">{announcement.linkLabel || "Learn more"}</Link>}
        </p>
        <button type="button" aria-label="Dismiss announcement" onClick={() => setDismissed(true)} className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm focus-visible:outline-2">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
    </aside>
  );
}
