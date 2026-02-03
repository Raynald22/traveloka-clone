import { StaticImageData } from "next/image";

// Import why buy feature images
import hassleFree from "@/assets/images/why-buy-bus/hassle-free.png";
import customerService from "@/assets/images/why-buy-bus/customer-service.png";
import completeInfo from "@/assets/images/why-buy-bus/complete-info.png";
import easyPayment from "@/assets/images/why-buy-bus/easy-payment.png";
import easierPayment from "@/assets/images/why-buy-bus/easier-payment.png";

export interface WhyBuyFeature {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  imagePosition: "left" | "right";
}

export const WHY_BUY_FEATURES: WhyBuyFeature[] = [
  {
    id: "1",
    title: "Hassle-free",
    description: "Buy bus and shuttle tickets anytime and anywhere with Traveloka. No more wasting time going to the terminal or agent office, now you can buy tickets from the comfort of home.",
    image: hassleFree,
    imagePosition: "left",
  },
  {
    id: "2",
    title: "24-hour Customer Service",
    description: "We provide 24-hour Customer Service. So, anytime you have a problem or question, call, chat, or send us a message from your Traveloka App. We'll be there, always.",
    image: customerService,
    imagePosition: "right",
  },
  {
    id: "3",
    title: "Complete Info",
    description: "From bus and shuttle schedules, routes, boarding and arrival points, and ticket prices, to their photos and facilities, you can find them all at Traveloka. We give a complete info to help you decide the best bus or shuttle for you.",
    image: completeInfo,
    imagePosition: "left",
  },
  {
    id: "4",
    title: "Easy Payment",
    description: "Whether you want to pay via bank transfer, credit card, or with cash at your favorite mini markets, we've got you covered.",
    image: easyPayment,
    imagePosition: "right",
  },
  {
    id: "5",
    title: "Easier Payment with PayLater",
    description: "PayLater allows you to book flight tickets at any time and secure your bookings without having to pay full immediately. Use the initial limit starting from 10 mio, then pay in 1-12 installments with low interest.",
    image: easierPayment,
    imagePosition: "left",
  },
];
