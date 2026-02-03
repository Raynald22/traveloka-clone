"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useTranslations } from "next-intl";

import { Container } from "./Container";
import { Button } from "@/shared/components/Button";
import travelokaLogo from "@/assets/logos/traveloka-logo.svg";
import travelokaLogoDark from "@/assets/logos/traveloka-logo.dark.svg";
import dealsIcon from "@/assets/icons/deals-icon.png";
import { Icon } from "./Icon";
import { CurrencyLanguageDropdown } from "./CurrencyLanguageDropdown";
import { useThrottle } from "@/shared/hooks/useThrottle";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { AuthModal } from "./AuthModal";
import { useLocaleRouter } from "@/shared/hooks/useLocaleRouter";

// Define tabs with translation keys
const PRODUCT_TABS = [
  { key: "tabs.hotels", href: "/hotels" },
  { key: "tabs.flights", href: "/flights" },
  { key: "tabs.trains", href: "/trains" },
  { key: "tabs.whoosh", href: "/whoosh" },
  { key: "tabs.busTravel", href: "/bus-and-shuttle" },
  { key: "tabs.airportTransfer", href: "/airport-transfer" },
  { key: "tabs.carRental", href: "/car-rental" },
  { key: "tabs.thingsToDo", href: "/things-to-do" },
  { key: "tabs.more", href: "/more" },
] as const;

const NAV_ITEMS = [
  { key: "navbar.deals", href: "/deals" },
  { key: "navbar.support", href: "/support" },
  { key: "navbar.partnership", href: "/partnership" },
  { key: "navbar.forCorporates", href: "/corporates" },
  { key: "navbar.bookings", href: "/bookings" },
] as const;

const NAV_HOVER_BASE =
  "flex items-center gap-1.5 h-9 px-3 rounded transition-all border border-transparent";

const NAV_HOVER_LIGHT =
  "text-white hover:text-white hover:bg-black/30";

const NAV_HOVER_DARK =
  "text-zinc-700 hover:text-zinc-900 hover:bg-black/5";

export function Navbar({ sticky = true }: { sticky?: boolean }) {
  const pathname = usePathname();
  const { localePath } = useLocaleRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const supportRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  // Cek apakah di homepage - support format /en-id, /id-sg, dll
  // Homepage adalah path yang cuma berisi locale (misal /en-id, /id-id)
  const isHomePage = /^\/[a-z]{2}-[a-z]{2}\/?$/.test(pathname) || pathname === "/";

  // Use useThrottle hook untuk throttle scroll handler
  const handleScroll = useThrottle(() => {
    setIsScrolled(window.scrollY > 10);
  }, 0);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close support dropdown when clicking outside
  useClickOutside(supportRef, () => setIsSupportOpen(false), isSupportOpen);

  // Navbar background logic:
  // - Homepage + not scrolled = transparent (hero image shows through)
  // - Homepage + scrolled = white
  // - Other pages = always white
  const navbarBg = isHomePage && !isScrolled ? "bg-transparent" : "bg-white shadow-sm border-none";

  // Use light variant (white text/logo) only when on homepage and not scrolled
  const isLightMode = isHomePage && !isScrolled;

  return (
    <header className={clsx(
      "transition-all duration-300",
      sticky ? "sticky top-0 z-50" : "relative",
      navbarBg
    )}>
      <div className="relative z-10">
        <Container>
        {/* Top bar */}
        <div className="flex h-13.75 items-center justify-between gap-2 lg:px-3">
          {/* Logo */}
          <div className="relative flex items-center shrink-0 -mt-1">
            <Link href={localePath("/")} className="relative z-1 flex items-center">
                <Image
                  src={isLightMode ? travelokaLogoDark : travelokaLogo}
                  alt="Traveloka"
                  priority
                  className="w-auto"
                  height={24}
                />
              </Link>
          </div>

          <div className="flex items-center text-sm font-medium flex-shrink-0 gap-0.5">
            <div className="block">
              <CurrencyLanguageDropdown variant={isLightMode ? "light" : "dark"} />
            </div>

              {/* Top nav items */}
            <nav className="flex items-center gap-1.5 mr-1.5">
                {NAV_ITEMS.map((item) => {
                  const isDeals = item.key === "navbar.deals";
                  const isSupport = item.key === "navbar.support";

                  if (isSupport) {
                    return (
                      <div key={item.key} className="relative" ref={supportRef}>
                        <button
                          type="button"
                          onClick={() => setIsSupportOpen(!isSupportOpen)}
                          className={clsx(
                          "hover:cursor-pointer",
                            NAV_HOVER_BASE,
                          isLightMode ? NAV_HOVER_LIGHT : NAV_HOVER_DARK
                          )}
                        >
                          {t(item.key)}
                        <span className={clsx(isLightMode ? "text-white/60" : "text-zinc-400")}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcSystemChevronDown"><path d="M17.4492 9.49072C17.7302 9.18655 18.2045 9.16784 18.5088 9.44873C18.813 9.72971 18.8317 10.204 18.5508 10.5083L12.5508 17.0083C12.4088 17.162 12.2092 17.2495 12 17.2495C11.7908 17.2495 11.5912 17.162 11.4492 17.0083L5.44922 10.5083C5.16833 10.204 5.18704 9.72971 5.49121 9.44873C5.79551 9.16784 6.2698 9.18656 6.55078 9.49072L12 15.394L17.4492 9.49072Z" fill="#FFFFFF"></path></svg>
                        </span>
                        </button>

                        {/* Support Dropdown */}
                        {isSupportOpen && (
                          <div className="absolute top-full right-0 mt-2 w-[140px] bg-white rounded-lg shadow-lg border border-zinc-200 z-50">
                            <Link
                            href={localePath("/help-center")}
                              className="flex items-center gap-2 px-3 pt-4 pb-2 text-sm text-zinc-900 hover:bg-zinc-50 transition-colors"
                              onClick={() => setIsSupportOpen(false)}
                            >
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                              </svg>
                              <span className="font-medium">Help Center</span>
                            </Link>

                            <Link
                            href={localePath("/contact-us")}
                              className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-900 hover:bg-zinc-50 transition-colors"
                              onClick={() => setIsSupportOpen(false)}
                            >
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                              </svg>
                              <span className="font-medium">Contact Us</span>
                            </Link>

                            <Link
                            href={localePath("/inbox")}
                              className="flex items-center gap-2 px-3 pt-2 pb-4 text-sm text-zinc-900 hover:bg-zinc-50 transition-colors"
                              onClick={() => setIsSupportOpen(false)}
                            >
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                <line x1="3" y1="9" x2="21" y2="9" />
                              </svg>
                              <span className="font-medium">My Inbox</span>
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                    href={localePath(item.href)}
                      className={clsx(
                      "flex items-center gap-1.5 px-2 py-1 leading-none h-9 rounded transition-all border border-transparent",
                        isLightMode
                          ? "text-white hover:text-white hover:bg-black/30"
                          : "text-zinc-700 hover:text-zinc-900 hover:bg-black/5"
                      )}
                    >
                      {isDeals && (
                        <Image
                          src={dealsIcon}
                          alt="Deals"
                          width={20}
                          height={20}
                          className="w-6 h-6"
                        />
                      )}
                      {t(item.key)}
                    </Link>
                  );
                })}
              </nav>

              {/* Auth */}
            <div className="flex items-center gap-1 h-9">
                <Button
                  variant="outline"
                  onClick={() => setIsLoginModalOpen(true)}
                size="sm"
                  className={clsx(
                  "px-2 py-1 lg:h-[38px] lg:w-[83.81px]",
                  isLightMode
                    ? "bg-transparent text-white hover:bg-transparent border-white hover:border-white hover:bg-black/30 cursor-pointer"
                    : "border-[#0194F3] cursor-pointer"
                )}
              >
                {/* <Icon name="user"
                className={clsx(
                  isLightMode ? "text-white h-5 w-3.5" : "text-[#0194F3] h-5 w-3.5"
                )} /> */}
                <svg 
                width="14" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcSystemUserAccountFill"
                 className={clsx(
                  isLightMode ? "text-white h-5 w-3.5" : "text-[#0194F3] h-5 w-3.5"
                )}
                >
                  <path fillRule="evenodd" clipRule="evenodd" d="M11.5 11.5C13.9853 11.5 15.5 9.98528 15.5 7.5C15.5 5.01472 13.9853 3 11.5 3C9.01472 3 7.5 5.01472 7.5 7.5C7.5 9.98528 9.01472 11.5 11.5 11.5ZM19.5 20C19.5 16.5 17 13.5 11.5 13.5C6 13.5 3.5 16.5 3.5 20C3.5 21.5 4.49902 21.5 4.49902 21.5H7.75V20C7.75 18.4812 8.98122 17.25 10.5 17.25H15.5C15.9142 17.25 16.25 17.5858 16.25 18C16.25 18.4142 15.9142 18.75 15.5 18.75H10.5C9.80964 18.75 9.25 19.3096 9.25 20V21.5H18.5C18.5 21.5 19.5 21.5 19.5 20Z" fill="#FFFFFF"></path></svg>
                {t("common.login")}
              </Button>

                <Button
                  onClick={() => setIsLoginModalOpen(true)}
                size="sm"
                className="bg-[#0194F3] hover:bg-[#0066cc] text-white font-bold cursor-pointer px-4 h-9"
                >
                  {t("common.register")}
                </Button>
              </div>
            </div>
        </div>

          {/* Product tabs */}
        
      </Container>
      <div
          className={clsx(
            "w-full",
          isLightMode
            ? "border-y border-white/10"
            : "border-b border-zinc-200"
        )}
        >
          <div className={clsx(
            "px-8.5 flex items-center mx-auto max-w-[1280px] lg:h-[44px]",
            isScrolled
          )}>
            <nav className="flex h-12 items-center gap-5.5 px-0.5">
              {PRODUCT_TABS.map((tab) => {
                const isActive = pathname.startsWith(tab.href);

                return (
                  <div key={tab.href}
                    className={clsx(
                      "text-sm font-bold whitespace-nowrap transition-all px-1 leading-1 h-10 flex items-center rounded border border-transparent cursor-pointer",
                      isActive
                        ? "border-b-2 border-t-transparent border-x-transparent text-[#687176]"
                        : isLightMode
                        ? "text-white hover:text-white hover:bg-black/30"
                        : "text-zinc-700 hover:text-zinc-900 hover:bg-black/5"
                    )}>
                    <Link
                      href={localePath(tab.href)}
                    >
                    {t(tab.key)}
                  </Link>
                  </div>
                  
                );
              })}
            </nav>
          </div>

      </div>
      </div>

      {/* Login Modal */}
      <AuthModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </header>
  );
}
