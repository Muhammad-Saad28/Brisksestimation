"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SERVICES_MENU, TRADES_MENU } from "@/data/menuData";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    dropdown: true,
    dropdownData: SERVICES_MENU,
  },
  {
    label: "Trades",
    href: "/trades",
    dropdown: true,
    dropdownData: TRADES_MENU,
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => {
    if (!mounted) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "h-16 bg-[#0f172a]/95 shadow-lg shadow-black/10"
          : "h-20 bg-[#0f172a]/90"
      } border-b border-white/[0.06] backdrop-blur-xl`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="inline-flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="Brisks Estimation"
            width={240}
            height={70}
            priority
            className={`transition-all duration-300 ${
              scrolled ? "h-9 w-auto" : "h-12 w-auto"
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {navItems.map((link) =>
            link.dropdown ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      openDropdown === link.href ? "rotate-180" : ""
                    }`}
                  />
                </Link>
                {openDropdown === link.href && (
                  <div className="absolute left-0 top-full mt-1 w-[520px] rounded-xl border border-white/[0.06] bg-[#0f172a]/98 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
                    <div className="grid grid-cols-3 gap-5">
                      {link.dropdownData?.map((group) => (
                        <div key={group.title}>
                          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-orange-400">
                            {group.title}
                          </p>
                          <div className="flex flex-col gap-0.5">
                            {group.items.map((item) => (
                              <Link
                                key={item.slug}
                                href={`${link.href}/${item.slug}`}
                                className={`rounded-md px-2 py-1.5 text-[12.5px] font-medium transition-colors ${
                                  pathname === `${link.href}/${item.slug}`
                                    ? "bg-white/10 text-orange-300"
                                    : "text-gray-400 hover:bg-white/[0.06] hover:text-white"
                                }`}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 border-t border-white/[0.06] pt-3">
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-orange-400 hover:text-orange-300 transition-colors"
                      >
                        View all {link.label.toLowerCase()} →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-white/10 text-white"
                    : "text-gray-300 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            )
          )}

          <div className="ml-4 flex items-center gap-3">
            <a
              href="tel:+15406004900"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-gray-300 hover:text-white transition-colors"
            >
              <Phone size={14} />
              <span className="hidden xl:inline">(540) 600-4900</span>
            </a>
            <Link
              href="/get-estimate"
              className="group relative overflow-hidden rounded-xl bg-orange-500 px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:bg-orange-600"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Get a Quote
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.06] bg-[#0f172a]/98 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-6 py-4">
            {navItems.map((link) =>
              link.dropdown ? (
                <details key={link.href} className="group">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-colors [&::-webkit-details-marker]:hidden">
                    {link.label}
                    <ChevronDown
                      size={14}
                      className="transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-white/[0.06] pl-3">
                    {link.dropdownData?.map((group) => (
                      <div key={group.title} className="py-1">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-orange-400">
                          {group.title}
                        </p>
                        {group.items.map((item) => (
                          <Link
                            key={item.slug}
                            href={`${link.href}/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className={`block rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                              pathname === `${link.href}/${item.slug}`
                                ? "bg-white/10 text-orange-300"
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-3 py-1.5 text-[13px] font-semibold text-orange-400"
                    >
                      View all {link.label.toLowerCase()} →
                    </Link>
                  </div>
                </details>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/get-estimate"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-center text-sm font-bold text-white"
            >
              Get a Quote <ArrowRight size={16} />
            </Link>
            <a
              href="tel:+15406004900"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] px-5 py-3 text-center text-sm font-semibold text-gray-300"
            >
              <Phone size={16} /> (540) 600-4900
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
