import Image from "next/image";
import Link from "next/link";

export function SiteLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" aria-label="BMICF homepage" className="inline-flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
      <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black bg-white">
        <Image className="max-w-none shrink-0 scale-[1.13]" src="/images/bmicf%20logo.png" alt="" width={56} height={56} priority={!footer} />
      </span>
      {!footer && <span className="hidden max-w-52 font-heading text-sm font-bold leading-tight text-site-primary sm:block">Buffalo Myanmar Indigenous Christian Fellowship</span>}
    </Link>
  );
}
