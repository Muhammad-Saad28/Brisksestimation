"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact Us", href: "/#contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");

    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  function isLinkActive(href: string): boolean {
    if (pathname !== "/") return false;
    return activeHash === href.slice(1);
  }

  return (
    <header className="sticky top-0 z-50 h-28 border-b border-[#e2e2e5] bg-[#f9f9fc]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/logo.png"
            alt="Brisks Estimation"
            width={320}
            height={92}
            priority
            className="h-16 w-auto md:h-[4.75rem]"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className={`border-b-2 pb-1 text-[13px] font-semibold uppercase tracking-[0.05em] transition-colors ${
                isLinkActive(link.href)
                  ? "border-[#fcaa46] text-[#885200]"
                  : "border-transparent text-[#42474e] hover:text-[#00263f]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="tel:+15406004900"
            className="hidden rounded-xl bg-[#00263f] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 md:inline-block"
          >
            (540) 600 4900
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#00263f] md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#e2e2e5] bg-[#f9f9fc] md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={`m-${link.href}`}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-[13px] font-semibold uppercase tracking-[0.05em] text-[#42474e] hover:bg-[#f3f3f6]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="tel:+15406004900"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-[#00263f] px-5 py-3 text-center text-[14px] font-semibold text-white"
            >
              (540) 600 4900
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
