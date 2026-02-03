import Image from "next/image";
import { Container } from "@/shared/components/Container";
import { FOOTER_LINKS, FOOTER_SOCIALS } from "@/shared/constant/footer";

// Payment partner images
import tpaylater from "@/assets/images/footer/payment/tpaylater.png";
import visa from "@/assets/images/footer/payment/visa.png";
import mastercard from "@/assets/images/footer/payment/mastercard.png";
import jcb from "@/assets/images/footer/payment/jcb.png";
import amex from "@/assets/images/footer/payment/amex.png";
import bri from "@/assets/images/footer/payment/bri.png";
import mandiri from "@/assets/images/footer/payment/mandiri.png";
import bca from "@/assets/images/footer/payment/bca.png";
import alto from "@/assets/images/footer/payment/alto.png";
import atmBersama from "@/assets/images/footer/payment/atm-bersama.png";
import bni from "@/assets/images/footer/payment/bni.png";
import prima from "@/assets/images/footer/payment/prima.png";
import alfamart from "@/assets/images/footer/payment/alfamart.png";
import gopay from "@/assets/images/footer/payment/gopay.png";
import cimbNiaga from "@/assets/images/footer/payment/cimb-niaga.png";
import indomaret from "@/assets/images/footer/payment/indomaret.png";
import permata from "@/assets/images/footer/payment/permata.jpeg";
import ovo from "@/assets/images/footer/payment/ovo.jpeg";

const PAYMENT_PARTNERS = [
  { name: "TPayLater", logo: tpaylater },
  { name: "Visa", logo: visa },
  { name: "Mastercard", logo: mastercard },
  { name: "JCB", logo: jcb },
  { name: "Amex", logo: amex },
  { name: "BCA", logo: bca },
  { name: "Mandiri", logo: mandiri },
  { name: "BRI", logo: bri },
  { name: "BNI", logo: bni },
  { name: "ATM Bersama", logo: atmBersama },
  { name: "Prima", logo: prima },
  { name: "Alto", logo: alto },
  { name: "GoPay", logo: gopay },
  { name: "Alfamart", logo: alfamart },
  { name: "OVO", logo: ovo },
  { name: "Indomaret", logo: indomaret },
  { name: "CIMB Niaga", logo: cimbNiaga },
  { name: "Permata", logo: permata },
];

const CERTIFICATION_LOGOS = [
  {
    name: "IATA",
    url: "https://ik.imagekit.io/tvlk/image/imageResource/2017/12/13/1513150321127-5096be77d2a19401b476853e54ba2cc6.svg?tr=dpr-2,h-35,q-75",
    width: 54,
    height: 35
  },
  {
    name: "ASITA",
    url: "https://ik.imagekit.io/tvlk/image/imageResource/2019/07/04/1562226590916-2361205eaa5ec2f3e1807157cd842950.svg?tr=dpr-2,h-35,q-75",
    width: 44.24,
    height: 35
  },
  {
    name: "BSI",
    url: "https://ik.imagekit.io/tvlk/image/imageResource/2021/05/10/1620638808154-e6c02ed786235ab59252628a9aa9b715.png?tr=dpr-2,h-35,q-75",
    width: 69,
    height: 35
  },
];

function PartnerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.7156 6.84473C11.5534 6.4458 12.5121 6.37089 13.4051 6.63867L16.9539 7.70215L19.1424 6.76562L19.327 6.69824C20.2594 6.41589 21.2646 6.9576 21.5223 7.92383L23.0145 13.5195L23.0477 13.6699C23.1796 14.4249 22.8024 15.1869 22.1063 15.5352L21.7293 15.7236C20.9922 16.092 20.1212 15.89 19.6121 15.2871L19.7322 15.8408C19.7886 16.1004 19.7037 16.3705 19.5086 16.5508L17.2088 18.6738L15.1756 20.5508L14.9881 20.7246C13.5673 22.0361 11.4925 22.3544 9.74298 21.5312L3.69708 18.6865L1.94415 17.9854C1.20037 17.6878 0.753314 16.923 0.859187 16.1289L1.62481 10.3857C1.75224 9.43201 2.6263 8.76035 3.58087 8.88184L6.28497 9.22461L10.5506 6.92871L10.7156 6.84473ZM9.91973 12.7451C8.74781 13.266 7.42261 13.1422 6.38458 12.4824L4.89825 17.5938L10.3816 20.1748C11.3633 20.6367 12.4938 20.5709 13.4051 20.0381L12.0731 19.1162L12.0125 19.0693C11.7234 18.8225 11.6626 18.3925 11.8836 18.0732C12.1046 17.7542 12.5285 17.6593 12.8611 17.8428L12.9266 17.8838L14.5984 19.041L15.5232 18.1875L14.0545 17.1035L13.9949 17.0547C13.7136 16.7993 13.6659 16.3671 13.8963 16.0547C14.1268 15.7424 14.5536 15.661 14.8807 15.8545L14.9451 15.8965L16.6453 17.1514L18.1756 15.7393L18.1307 15.5322C17.0002 15.7478 15.8072 15.4352 14.9197 14.6367L11.8592 11.8828L9.91973 12.7451ZM3.39141 10.3691C3.2552 10.3518 3.13054 10.448 3.11212 10.584L2.34649 16.3271C2.33138 16.4405 2.39467 16.5502 2.50079 16.5928L3.51055 16.9961L5.17071 11.2891L4.91387 10.9688C4.8155 10.8458 4.76043 10.6961 4.75177 10.542L3.39141 10.3691ZM19.7859 8.12891L19.7332 8.14453L18.0262 8.87598L20.7234 14.2705L20.7508 14.3125C20.8225 14.4039 20.9504 14.4357 21.0584 14.3818L21.4354 14.1934C21.5279 14.1469 21.5815 14.0495 21.5731 13.9492L21.5652 13.9053L20.0731 8.30957C20.0385 8.18098 19.9109 8.1057 19.7859 8.12891ZM12.9744 8.0752C12.4746 7.92529 11.9402 7.95444 11.4627 8.15332L11.2615 8.24902L6.64727 10.7324C7.28719 11.5241 8.37926 11.7888 9.31036 11.375L11.6951 10.3145L11.7986 10.2773C12.0432 10.2093 12.3094 10.2692 12.5018 10.4424L15.9227 13.5215C16.6321 14.1599 17.6678 14.2813 18.5057 13.8242L18.7547 13.6875L16.4734 9.125L12.9744 8.0752ZM16.5262 3.41797C16.8208 3.17779 17.2555 3.19517 17.5301 3.46973C17.8228 3.76259 17.8228 4.23741 17.5301 4.53027L16.5301 5.53027C16.2372 5.82312 15.7624 5.82304 15.4695 5.53027C15.1766 5.23738 15.1766 4.76262 15.4695 4.46973L16.4695 3.46973L16.5262 3.41797ZM6.46954 3.46973C6.74415 3.19525 7.17891 3.1777 7.47344 3.41797L7.53009 3.46973L8.53009 4.46973L8.58184 4.52637C8.82201 4.8209 8.80453 5.2557 8.53009 5.53027C8.25553 5.80483 7.82076 5.82221 7.52618 5.58203L7.46954 5.53027L6.46954 4.53027L6.41778 4.47363C6.17747 4.17905 6.19493 3.74433 6.46954 3.46973ZM11.9998 1.75C12.4139 1.75014 12.7498 2.08587 12.7498 2.5V3.5C12.7498 3.91413 12.4139 4.24986 11.9998 4.25C11.5856 4.25 11.2498 3.91421 11.2498 3.5V2.5C11.2498 2.08579 11.5856 1.75 11.9998 1.75Z" fill="#FFFFFF" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1C2930] text-zinc-300 h-[849.6px] pt-14">
      <Container>
        <div className="grid gap-7 md:grid-cols-[1.3fr_1fr_1fr_1.2fr] mb-25 px-2.5">
          {/* Brand + Partners */}
          <div className="-mt-8">
            {/* Traveloka Logo */}
            <Image
              src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/a/ad89f39fe62c8b500e6f9a25fa4427d8.svg"
              alt="Traveloka"
              width={200}
              height={90}
            />

            {/* Certification Logos */}
            <div className="flex items-center gap-6 mb-4">
              {CERTIFICATION_LOGOS.map((cert) => (
                <Image
                  key={cert.name}
                  src={cert.url}
                  alt={cert.name}
                  width={cert.width}
                  height={cert.height}
                />
              ))}
            </div>

            {/* Partner Button */}
            <button className="inline-flex items-center gap-2 rounded-[10px] bg-[#354148] px-6 py-4 text-base font-medium leading-6 text-white mb-4">
              <PartnerIcon />
              <div className="ml-1">Partner with Traveloka</div>
            </button>

            {/* Payment Partners */}
            <div>
              <div className="mb-3 text-base font-bold leading-5 text-white">
                Payment Partners
              </div>
              <div className="grid grid-cols-4">
                {PAYMENT_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex w-18 h-12 items-center justify-center rounded-lg bg-white mb-2"
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={57}
                      height={19}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* About */}
          <FooterColumn title="About Traveloka" items={FOOTER_LINKS.about}>
            <div className="mt-6">
              <div className="mb-2 mt-10 text-base font-bold leading-5 text-white">
                Follow us on
              </div>
              <div className="grid gap-3 space-y-1">
                {FOOTER_SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    className="flex cursor-pointer hover:underline text-sm font-semibold leading-5 grayscale-[1] hover:grayscale-0 hover:text-white items-center justify-start gap-2"
                    title={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={24}
                      height={24}
                      className=""
                    />
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </FooterColumn>

          {/* Products */}
          <FooterColumn title="Products" items={FOOTER_LINKS.products} />

          {/* Others + App */}
          <div className="space-y-6 mb-9">
            <FooterColumn title="Others" items={FOOTER_LINKS.others} />

            <div className="mt-10 ml-16">
              <div className="mb-3 text-base font-bold leading-5 text-white">
                Download Traveloka App
              </div>
              <div className="flex flex-col gap-4">
                <a href="https://traveloka.onelink.me/OzTp?c=&af_adset=&af_ad=&af_label=753EFDD5D2E83C5FE00B04490FA9BC7ACBB8ED2EE1918B516D496B95E3AF8141&is_retargeting=true&af_click_lookback=7d&af_reengagement_window=30d&af_force_deeplink=true&pid=Traveloka%20Desktop&deep_link_value=traveloka%3A%2F%2Fpromotion%2Fnew-user-promo1&af_dp=traveloka%3A%2F%2Fpromotion%2Fnew-user-promo1" className="block">
                  <Image
                    src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/f519939e72eccefffb6998f1397901b7.svg"
                    alt="Get it on Google Play"
                    width={135}
                    height={40}
                    className="h-10 w-auto opacity-[0.65] hover:opacity-[1]"
                  />
                </a>
                <a href="https://traveloka.onelink.me/OzTp?c=&af_adset=&af_ad=&af_label=753EFDD5D2E83C5FE00B04490FA9BC7ACBB8ED2EE1918B516D496B95E3AF8141&is_retargeting=true&af_click_lookback=7d&af_reengagement_window=30d&af_force_deeplink=true&pid=Traveloka%20Desktop&deep_link_value=traveloka%3A%2F%2Fpromotion%2Fnew-user-promo1&af_dp=traveloka%3A%2F%2Fpromotion%2Fnew-user-promo1" className="block">
                  <Image
                    src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/1/18339f1ae28fb0c49075916d11b98829.svg"
                    alt="Download on the App Store"
                    width={120}
                    height={40}
                    className="h-10 w-auto opacity-[0.65] hover:opacity-[1]"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="text-center">
        <hr className="mb-6 opacity-[0.15] border-[#cdd0d1] border" />
        <div className="text-sm font-medium leading-5 text-white whitespace-pre-wrap">
          Copyright © {new Date().getFullYear()} Traveloka. All rights reserved
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
  children,
}: {
  title: string;
  items: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="ml-17">
      <div className="mb-4 text-base font-bold leading-5 text-white">{title}</div>
      <ul className="space-y-3 text-sm font-semibold leading-5">
        {items.map((x) => (
          <li key={x} className="text-[#A0A5A8] hover:text-white cursor-pointer hover:underline">
            {x}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}
