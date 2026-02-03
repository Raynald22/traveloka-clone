import { StaticImageData } from "next/image";

// Import payment partner images
import bca from "@/assets/images/payment/bca.png";
import mandiri from "@/assets/images/payment/mandiri.png";
import bni from "@/assets/images/payment/bni.png";
import bri from "@/assets/images/payment/bri.png";
import visa from "@/assets/images/payment/visa.png";
import mastercard from "@/assets/images/payment/mastercard.png";
import atmBersama from "@/assets/images/payment/atm-bersama.png";
import alto from "@/assets/images/payment/alto.png";
import prima from "@/assets/images/payment/prima.png";
import alfamart from "@/assets/images/payment/alfamart.png";
import indomaret from "@/assets/images/payment/indomaret.png";
import mandiriClickpay from "@/assets/images/payment/mandiri-clickpay.png";

export interface PaymentPartner {
  id: string;
  name: string;
  logo: StaticImageData;
}

export const PAYMENT_PARTNERS: PaymentPartner[] = [
  { id: "1", name: "BCA", logo: bca },
  { id: "2", name: "Mandiri", logo: mandiri },
  { id: "3", name: "BNI", logo: bni },
  { id: "4", name: "Bank BRI", logo: bri },
  { id: "5", name: "VISA", logo: visa },
  { id: "6", name: "Mastercard", logo: mastercard },
  { id: "7", name: "ATM Bersama", logo: atmBersama },
  { id: "8", name: "ALTO", logo: alto },
  { id: "9", name: "Prima", logo: prima },
  { id: "10", name: "Alfamart", logo: alfamart },
  { id: "11", name: "Indomaret", logo: indomaret },
  { id: "12", name: "Mandiri Clickpay", logo: mandiriClickpay },
];
