"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  CURRENCIES,
  LANGUAGES,
  type Currency,
  type Language,
} from "@/shared/stores/localeSlice";
import { getCountryByCurrency } from "@/shared/config/locale-config";
import { CountryFlag } from "./CountryFlag";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { cn } from "@/shared/utils/cn";
import clsx from "clsx";
import Image from "next/image";
interface CurrencyLanguageDropdownProps {
  variant?: "light" | "dark";
}

const NAV_HOVER_BASE =
  "flex items-center gap-1.5 h-9 px-3 rounded transition-all border border-transparent";

const NAV_HOVER_LIGHT =
  "text-white hover:text-white hover:bg-black/30";

const NAV_HOVER_DARK =
  "text-zinc-700 hover:text-zinc-900 hover:bg-black/5";


export function CurrencyLanguageDropdown({ variant = "light" }: CurrencyLanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempCurrency, setTempCurrency] = useState<Currency | null>(null);
  const [tempLanguage, setTempLanguage] = useState<Language | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Pakai API baru dari LocaleProvider
  const { language, currency, country, switchLanguage, switchCountry } = useLocale();
  const t = useTranslations();

  useClickOutside(dropdownRef, () => {
    setIsOpen(false);
    setTempCurrency(null);
    setTempLanguage(null);
  }, isOpen);

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTempCurrency(currency);
      setTempLanguage(language);
    }
  };

  const handleDone = () => {
    // Cari country code dari currency yang dipilih
    // Misal: IDR -> id, SGD -> sg
    if (tempCurrency && tempCurrency !== currency) {
      const newCountry = getCountryByCurrency(tempCurrency);
      if (newCountry) {
        switchCountry(newCountry);
      }
    }

    // Ganti bahasa
    if (tempLanguage && tempLanguage !== language) {
      switchLanguage(tempLanguage);
    }

    setIsOpen(false);
  };

  const currentCurrency = CURRENCIES.find((c) => c.code === currency);
  const displayLanguage = language === "id" ? "ID" : "EN";

  // Split currencies into 2 columns
  const midPoint = Math.ceil(CURRENCIES.length / 2);
  const leftCurrencies = CURRENCIES.slice(0, midPoint);
  const rightCurrencies = CURRENCIES.slice(midPoint);

  const selectedCurrency = tempCurrency || currency;
  const selectedLanguage = tempLanguage || language;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={handleOpen}
        className={clsx(
          "hover:cursor-pointer transition-all",
            NAV_HOVER_BASE,
            variant === "light" ? NAV_HOVER_LIGHT : NAV_HOVER_DARK
            )}
      >
        <CountryFlag countryCode={currentCurrency?.flag || "ID"} />
        <span>{currency} | {displayLanguage}</span>
        <span className={cn(variant === "dark" ? "text-zinc-400" : "text-white/60")}>
        {/* <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcSystemChevronDown"><path d="M17.4492 9.49072C17.7302 9.18655 18.2045 9.16784 18.5088 9.44873C18.813 9.72971 18.8317 10.204 18.5508 10.5083L12.5508 17.0083C12.4088 17.162 12.2092 17.2495 12 17.2495C11.7908 17.2495 11.5912 17.162 11.4492 17.0083L5.44922 10.5083C5.16833 10.204 5.18704 9.72971 5.49121 9.44873C5.79551 9.16784 6.2698 9.18656 6.55078 9.49072L12 15.394L17.4492 9.49072Z" fill="#FFFFFF"></path></svg> */}
        <Image 
          src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/3/3caef547b77d267f5528302f0e4cf2e4.svg"
          alt="Chevron Down"
          width={12}
          height={12}
        />
        </span>
      </button>

      {isOpen && (
        <div className="fixed md:absolute -left-1/2 mt-1 z-50 bg-white rounded-lg shadow-2xl border border-zinc-200 overflow-hidden  md:w-[845px] -translate-x-1/5">
          <div className="flex h-[415px] max-h-[336px]">
            {/* Currency Section */}
            <div className="flex-1 border-r border-zinc-200 flex flex-col px-6 py-6">
              <div className="border-b border-zinc-100 shrink-0">
                <h3 className="font-semibold text-zinc-900 text-base">{t("currency.selectCurrency")}</h3>
              </div>
              <div className="flex overflow-y-auto gap-2">
                {/* Left Column */}
                <div className="flex-3">
                  {leftCurrencies.map((curr) => (
                    <button
                      key={curr.code}
                      type="button"
                      onClick={() => setTempCurrency(curr.code)}
                      className={cn(
                        "w-full flex items-center text-sm font-medium transition text-left h-8 px-2",
                        selectedCurrency === curr.code
                          ? "bg-[#fdfff5]"
                          : "hover:bg-zinc-50"
                      )}
                    >
                      <span className={cn(
                        "font-bold min-w-[40px] bg-[#f0f1f2] text-center mr-2 rounded-sm",
                        selectedCurrency === curr.code ? "text-[#00AA5B] bg-[#ddfeb4]" : "text-[#4f5254]"
                      )}>
                        {curr.code}
                      </span>
                      <span className={cn(
                        "flex-1 text-zinc-600"
                      )}>
                        {curr.name} <span className="text-zinc-400">({curr.symbol})</span>
                      </span>
                      {selectedCurrency === curr.code && (
                        <Icon name="check" className="h-4 w-4 text-[#00AA5B] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
                {/* Right Column */}
                <div className="flex-2">
                  {rightCurrencies.map((curr) => (
                    <button
                      key={curr.code}
                      type="button"
                      onClick={() => setTempCurrency(curr.code)}
                      className={cn(
                        "w-full flex items-center gap-2 transition text-left h-8",
                        selectedCurrency === curr.code
                          ? "bg-[#fdfff5]"
                          : "hover:bg-zinc-50"
                      )}
                    >
                      <span className={cn(
                        "font-bold min-w-[48px]",
                        selectedCurrency === curr.code ? "text-[#00AA5B]" : "text-[#4f5254]"
                      )}>
                        {curr.code}
                      </span>
                      <span className={cn(
                        "flex-1 text-zinc-600 text-sm font-medium"
                      )}>
                        {curr.name} <span className="text-zinc-400">({curr.symbol})</span>
                      </span>
                      {selectedCurrency === curr.code && (
                        <Icon name="check" className="h-4 w-4 text-[#00AA5B] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Language Section */}
            <div className="flex flex-col px-6 pt-6">
              <div className="border-b border-zinc-100 my-1">
                <h3 className="font-semibold text-zinc-900 text-base">{t("language.selectLanguage")}</h3>
              </div>
              <div className="flex-1 py-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setTempLanguage(lang.code)}
                    className={cn(
                      "w-full flex items-center justify-between px-6 text-sm transition h-8",
                      selectedLanguage === lang.code
                        ? "text-[#029d24] bg-[#fdfff5]"
                        : "text-zinc-700 hover:bg-zinc-50"
                    )}
                  >
                    <span className="font-bold">{lang.name}</span>
                    {selectedLanguage === lang.code && (
                      <Icon name="check" className="h-4 w-4 text-[#00AA5B]" />
                    )}
                  </button>
                ))}
              </div>
              {/* Done Button */}
              <div className="border-t p-4 border-zinc-100 mt-auto flex justify-end">
                <Button
                  variant="primary"
                  // size="sm"
                  onClick={handleDone}
                  className="bg-[#0194F3] px-3 hover:bg-[#0180d4] rounded-full text-xs font-semibold h-8 w-fit"
                >
                  {language === "id" ? "Selesai" : "Done"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
