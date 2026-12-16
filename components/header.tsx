"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // closes itself after navigation

  return (
    <div className="border-b border-line bg-ivory">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3 xl:max-w-7xl" onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}>
        <Link href="/" aria-label="SS Works, for serious money matters. Home" className="block shrink-0 no-underline">
          <Image src="/brand/ss-works-logo.png" alt="" width={190} height={55} priority unoptimized className="block" />
          <span className="mt-0.5 block text-lg leading-none font-semibold text-navy italic">for serious money matters.</span>
        </Link>
        <button type="button" className="btn-secondary !min-h-11 !px-4 xl:hidden" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenOn(open ? null : path)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={`${open ? "block" : "hidden"} w-full xl:block xl:w-auto`}>
          <ul className="flex flex-col py-2 xl:flex-row xl:gap-5 xl:py-0">
            {nav.map((item) => {
              const current = item.href === "/" ? path === "/" : path.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current ? "page" : undefined} onClick={() => setOpenOn(null)}
                    className={`block py-2 text-base whitespace-nowrap no-underline hover:underline ${current ? "font-bold text-navy underline decoration-gold decoration-2" : "text-ink"}`}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
