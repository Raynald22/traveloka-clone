import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { NotFoundBackground } from "@/shared/pages/not-found/components/NotFoundBackground";
import { DoorIllustration } from "@/shared/pages/not-found/components/DoorIllustration";
import { DEFAULT_LOCALE } from "@/shared/config/locale-config";

/**
 * Root Not Found Page
 *
 * Halaman 404 untuk route di luar [locale] segment.
 * Pakai design dari shared/pages/not-found tapi tanpa locale context.
 * Text di-hardcode karena tidak ada akses ke useTranslations.
 */
export default function NotFound() {
  return (
    <main className="relative min-h-dvh">
      <NotFoundBackground />

      <Container>
        <div className="flex min-h-dvh items-center justify-center px-4 py-12">
          <div className="w-full max-w-5xl rounded-lg bg-white shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
            <div className="grid md:grid-cols-[1fr_auto_1fr]">
              {/* Kiri - Ilustrasi */}
              <div className="flex items-center justify-center px-10 py-12">
                <DoorIllustration />
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-[#DCEAF8]" />

              {/* Kanan - Text */}
              <div className="px-10 py-12">
                <div className="text-[56px] font-extrabold leading-none text-[#0B1F33]">
                  404
                </div>

                <h1 className="mt-2 text-[28px] font-extrabold leading-tight text-[#0B1F33]">
                  Page Not Found
                </h1>

                <p className="mt-5 text-[15px] leading-6 text-[#3B556B]">
                  Sorry, the page you are looking for does not exist or has been moved.
                </p>

                <p className="mt-3 text-[15px] leading-6 text-[#3B556B]">
                  Please check the URL or go back to the homepage.
                </p>

                <div className="mt-8">
                  <Link
                    href={`/${DEFAULT_LOCALE}`}
                    className="inline-block w-full max-w-[420px]"
                  >
                    <button className="h-11 w-full rounded-md bg-[#FF5B2E] text-white hover:bg-[#E94E25] font-bold transition-colors">
                      Back to Home
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}