"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navLinks = [
  { label: "Bizi Tanıyın", href: "/bizi-taniyin" },
  {
    label: "Matbaa",
    href: "#",
    children: [{ label: "Davetiye", href: "/davetiye" }],
  },
  { label: "Mağaza", href: "/magaza" },
  {
    label: "Sipariş",
    href: "#",
    children: [
      { label: "Matbaa Sipariş Formu", href: "/siparis/matbaa" },
      { label: "Davetiye Sipariş Formu", href: "/siparis/davetiye" },
      { label: "Kaşe – Mühür Siparişi", href: "/siparis/kase" },
    ],
  },
  { label: "Referanslarımız", href: "/referanslarimiz" },
  { label: "İletişim", href: "/iletisim" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-gray-mid bg-white/95 backdrop-blur-sm">
      <div className="container-custom flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span className="font-heading text-2xl font-bold text-brand-red tracking-tight">
            DOKA
          </span>
          <span className="ml-1 hidden text-xs text-brand-gray sm:block">
            Matbaa · Reklam · Promosyon
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 rounded px-3 py-2 text-sm font-medium text-brand-gray transition-colors hover:text-brand-red">
                  {link.label}
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === link.label && (
                  <div className="absolute left-0 top-full min-w-[200px] border border-brand-gray-mid bg-white shadow-md">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-brand-gray transition-colors hover:bg-brand-gray-light hover:text-brand-red"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded px-3 py-2 text-sm font-medium transition-colors hover:text-brand-red",
                  pathname === link.href
                    ? "text-brand-red"
                    : "text-brand-gray"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Phone + mobile button */}
        <div className="flex items-center gap-3">
          <a
            href="tel:02243340477"
            className="hidden text-sm font-semibold text-brand-red md:block"
          >
            0224 334 04 77
          </a>
          <button
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü"
          >
            <span className={clsx("h-0.5 w-6 bg-brand-dark transition-all", mobileOpen && "translate-y-2 rotate-45")} />
            <span className={clsx("h-0.5 w-6 bg-brand-dark transition-all", mobileOpen && "opacity-0")} />
            <span className={clsx("h-0.5 w-6 bg-brand-dark transition-all", mobileOpen && "-translate-y-2 -rotate-45")} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-brand-gray-mid bg-white lg:hidden">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.children ? (
                <>
                  <p className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brand-gray">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-6 py-2 text-sm text-brand-gray hover:text-brand-red"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-brand-gray hover:text-brand-red border-b border-brand-gray-mid"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
          <div className="px-4 py-4">
            <a href="tel:02243340477" className="btn-primary w-full justify-center">
              0224 334 04 77
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
