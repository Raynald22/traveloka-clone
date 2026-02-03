'use client';

import Link from "next/link";
import { useTranslations } from 'next-intl';
import { Button } from "@/shared/components/Button";
import { DoorIllustration } from "./DoorIllustration";
import { useLocaleRouter } from "@/shared/hooks/useLocaleRouter";

export function NotFoundCard() {
  const t = useTranslations();
  const { localePath } = useLocaleRouter();
  return (
    <div className="w-full max-w-5xl rounded-lg bg-white shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
      <div className="grid md:grid-cols-[1fr_auto_1fr]">
        {/* Left */}
        <div className="flex items-center justify-center px-10 py-12">
          <DoorIllustration />
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-[#DCEAF8]" />

        {/* Right */}
        <div className="px-10 py-12">
          <div className="text-[56px] font-extrabold leading-none text-[#0B1F33]">
            {t("notFound.code")}
          </div>

          <h1 className="mt-2 text-[28px] font-extrabold leading-tight text-[#0B1F33]">
            {t("notFound.title")}
          </h1>

          <p className="mt-5 text-[15px] leading-6 text-[#3B556B]">
            {t("notFound.description1")}
          </p>

          <p className="mt-3 text-[15px] leading-6 text-[#3B556B]">
            {t("notFound.description2")}
          </p>

          <div className="mt-8">
            <Link href={localePath("/")} className="inline-block w-full max-w-[420px]">
              <Button className="h-11 w-full rounded-md bg-[#FF5B2E] text-white hover:bg-[#E94E25] font-bold">
                {t("notFound.backToHome")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
