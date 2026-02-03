import { StaticImageData } from "next/image";

// Import how-to-book images
import step1 from "@/assets/images/how-to-book-bus/1.png";
import step2 from "@/assets/images/how-to-book-bus/2.png";
import step3 from "@/assets/images/how-to-book-bus/3.png";
import step4 from "@/assets/images/how-to-book-bus/4.png";
import step5 from "@/assets/images/how-to-book-bus/5.png";
import step6 from "@/assets/images/how-to-book-bus/6.png";
import step7 from "@/assets/images/how-to-book-bus/7.png";

export interface HowToBookStep {
  id: string;
  step: number;
  title: string;
  description: string;
  image: StaticImageData;
}

export const HOW_TO_BOOK_STEPS: HowToBookStep[] = [
  {
    id: "1",
    step: 1,
    title: "Fill in your trip details",
    description:
      "Start your search by filling in your departure location and destination, date of travel, and number of seats.",
    image: step1,
  },
  {
    id: "2",
    step: 2,
    title: "See schedules and prices",
    description:
      "See bus/shuttle options, including their routes, schedules, and ticket prices. You can also filter your search to find your favorite bus or shuttle operator more easily.",
    image: step2,
  },
  {
    id: "3",
    step: 3,
    title: "See bus/shuttle details",
    description:
      "Check the bus or shuttle details including facilities, seat layout, boarding point, and arrival point.",
    image: step3,
  },
  {
    id: "4",
    step: 4,
    title: "Fill in passenger details",
    description:
      "Enter passenger information and select your preferred seats. Make sure all details are correct.",
    image: step4,
  },
  {
    id: "5",
    step: 5,
    title: "Check your booking",
    description:
      "Review your booking details including trip information, passenger details, and total price before proceeding to payment.",
    image: step5,
  },
  {
    id: "6",
    step: 6,
    title: "Get your e-ticket",
    description:
      "After payment is confirmed, you will receive your e-ticket via email and in your Traveloka app.",
    image: step6,
  },
  {
    id: "7",
    step: 7,
    title: "Show your e-ticket to board the bus",
    description:
      "Present your e-ticket to the bus staff at the boarding point. You can show it from your phone or print it out.",
    image: step7,
  },
];
