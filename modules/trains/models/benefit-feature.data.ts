import { BenefitFeature } from "./benefit-feature.type";
import ReliableBooking from '@/assets/icons/reliable-booking.png'
import EasyCheckin from '@/assets/icons/easy-checkin.png'
import BestPrice from '@/assets/icons/best-price.png'
import PaymentOptions from '@/assets/icons/payment-options.png'
import SearchResults from '@/assets/icons/search-results.png'
import SecureTransaction from '@/assets/icons/secure-transaction.png'
import PayLater from '@/assets/icons/paylater.png'

export const BENEFIT_FEATURES: BenefitFeature[] = [
  {
    title: "Reliable Booking",
    description:
      "Our system is expertly designed to connect directly with PT KAI, so you can be sure that your e-ticket will be issued and your seat is secured.",
    icon: ReliableBooking,
    align: "left",
  },
  {
    title: "Easy Check-in",
    description:
      "Check in and get your official boarding pass from PT KAI simply by scanning the barcode in your e-ticket at the station’s self-printing facility.",
    icon: EasyCheckin,
    align: "right",
  },
  {
    title: "Best Price",
    description:
      "Find the most competitive prices, with special discounts for newsletter subscribers and Traveloka members.",
    icon: BestPrice,
    align: "left",
  },
  {
    title: "Various Payment Options",
    description:
      "Booking your train tickets on Traveloka now easier with various payment options from ATM Transfer, Credit Card to Internet Banking.",
    icon: PaymentOptions,
    align: "right",
  },
  {
    title: "Most Extensive Search Results",
    description:
      "Choose the best train schedule to suit your needs. Here you can find all train schedules for the next 90 days, covering all classes from Economy, Business, to Executive.",
    icon: SearchResults,
    align: "left",
  },
  {
    title: "Secure Online Transaction Guaranteed",
    description:
      "Security and privacy of your online transaction are protected by RapidSSL authorized technology. Receive instant confirmation and e-ticket directly in your email.",
    icon: SecureTransaction,
    align: "right",
  },
  {
    title: "Easier Payment with PayLater",
    description:
      "PayLater allows you to book train tickets at any time and secure your bookings without having to pay full immediately. Use the initial limit starting from 10 mio, then pay in 1–12 installments with low interest.",
    icon: PayLater,
    align: "left",
  },
];