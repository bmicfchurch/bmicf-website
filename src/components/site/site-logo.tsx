import Image from "next/image";
import Link from "next/link";
import type {CmsImage} from "@/sanity/lib/types";
import {SanityImage} from "./sanity-image";

export function SiteLogo({ footer = false, logo, churchName = "Buffalo Myanmar Indigenous Christian Fellowship" }: { footer?: boolean; logo?: CmsImage; churchName?: string }) {
  return (
    <Link href="/" aria-label="BMICF homepage" className="inline-flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
      <span className={`flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-black bg-white ${footer ? "border" : "border-[0.5px]"}`}>
        {logo?.asset ? <SanityImage image={logo} width={56} height={56} sizes="56px" className="size-14 max-w-none shrink-0 object-cover" priority={!footer} /> : <Image className="max-w-none shrink-0 scale-[1.13]" src="/images/bmicf%20logo.png" alt="" width={56} height={56} priority={!footer} />}
      </span>
      {!footer && <span className="hidden max-w-52 font-heading text-sm font-bold leading-tight text-site-primary sm:block">{churchName}</span>}
    </Link>
  );
}
