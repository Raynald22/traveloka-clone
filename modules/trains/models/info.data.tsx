import { ReactNode } from "react";
import { ArticleInfo } from "./train.types";

export const INFO: ArticleInfo[] = [
  {
    title: "Check-in",
    content: (
      <>
        <p className="mb-[14px]">
          Boarding passes can be printed at self-service machines at all
          stations 7 days before the train's departure time.
        </p>
        <p className="mb-[14px]">
          For check-in within 24 hours of the train's departure, boarding pass
          can only be printed at the departure stations.
        </p>
        <p className="mb-[14px]">
          Passengers can get an electronic boarding pass through this
          application starting 2 hours before the train's schedule departure.
        </p>
      </>
    ),
  },
  {
    title: "Passengers",
    content: (
      <>
        <p className="mb-[14px]">
          Pregnant women who rides a long-distance train must meet the following
          criteria:
        </p>
        <ul className="list-decimal pl-10 mb-6 mt-4">
          <li>Pregnancy age between 14 and 28 weeks</li>
          <li>In good health</li>
          <li>No complications during pregnancy</li>
          <li>Accompanied by at least one adult passenger</li>
        </ul>
        <p className="mb-[14px]">
          Passengers 3 years old and older are considered adults, hence subject
          to adult fares, and will be assigned seats based on their tickets.
        </p>
        <p className="mb-[14px]">
          Passengers under 3 years old are considered infants and will not be
          charged a ticket fare if they do not take their own seat.
        </p>
        <p className="mb-[14px]">
          Infant passengers will be charged a ticket fare if they take their own
          seat.
        </p>
      </>
    ),
  },
  {
    title: "Coupons",
    content: (
      <>
        <p className="mb-[14px]">
          Coupons will be obtained after e-tickets are issued.
        </p>
        <p className="mb-[14px]">
          Coupons can be used immediately after they are obtained and are added
          to the My Coupons page.
        </p>
        <p className="mb-[14px]">Check coupons on the Traveloka app by:</p>
        <ul className="list-decimal pl-10 mb-6 mt-4">
          <li>
            Tap the "<strong>My Account</strong>"" menu at the bottom right of
            the screen.
          </li>
          <li>
            Scroll down the screen and find the "<strong>My Coupons</strong>"
            menu.
          </li>
          <li>
            Tap to go to the "<strong>My Coupons</strong>" page.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Cancellation & Refund",
    content: (
      <>
        <p className="mb-[14px]">
          To cancel your ticket and request a refund, please visit the station
          or process it via KAI booking app.
        </p>
        <p className="mb-[14px]">
          Refunds at the station counter can only be processed up to 30 minutes
          before the departure time.
        </p>
        <p className="mb-[14px]">
          Refunds via the KAI booking app can be made no later than 2 hours
          before the departure time.
        </p>
        <p className="mb-[14px]">
          You'll receive a refund amount of 75% of the original ticket price.
        </p>
      </>
    ),
  },
  {
    title: "Reschedule",
    content: (
      <>
        <p className="mb-[14px]">
          To request a reschedule, please visit the station or process it via KAI booking app.
        </p>
        <p className="mb-[14px]">
          Reschedule at the station counter can only be processed up to 60 minutes before the departure time.
        </p>
        <p className="mb-[14px]">
          Reschedule via the KAI booking app can be made no later than 2 hours before the departure time.
        </p>
        <p className="mb-[14px]">
          The reschedule fee is 25% of the ticket price.
        </p>
      </>
    ),
  },
];
