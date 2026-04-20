import { useState } from 'react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'News', href: '#services' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#contact' },
  { label: 'Make Enquiry', href: '#contact' },
];

function ArrowRightIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute left-5 right-5 top-5 z-50 max-w-none">
      <div className="w-full border border-neutral-200/90 bg-white/95 shadow-sm backdrop-blur-sm">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-5 md:px-10 md:py-7 lg:px-14">
          <nav
            className="hidden flex-1 items-center gap-9 font-['Work_Sans'] text-[14px] font-normal leading-[140%] tracking-[0px] text-neutral-900 md:flex lg:gap-11"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item, index) => (
              <a key={`${item.label}-${index}`} href={item.href} className="hover:text-neutral-500">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 border border-black bg-[#FFFCFA] px-4 py-2.5 font-['Work_Sans'] text-[16px] font-normal leading-[110%] tracking-[0px] text-[#221F20] hover:bg-black hover:text-white md:px-5 md:py-3"
          >
            <span>Contact us</span>
            <ArrowRightIcon className="size-4" />
          </a>

          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center border border-neutral-200 bg-neutral-100 text-neutral-900 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="sr-only">Menu</span>
            <svg className="size-5" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M3 5h14M5 10h10M3 15h14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`border-t border-neutral-100 bg-white md:hidden ${mobileOpen ? 'block' : 'hidden'}`}
        >
          <nav className="flex flex-col px-5 py-4 text-sm font-medium tracking-[0.06em]" aria-label="Mobile">
            {NAV_LINKS.map((item, index) => (
              <a
                key={`mobile-${item.label}-${index}`}
                href={item.href}
                className="border-b border-neutral-100 py-3 last:border-b-0"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
