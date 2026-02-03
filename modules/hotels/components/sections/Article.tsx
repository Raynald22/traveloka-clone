"use client";
import { useState } from "react";

export default function Article() {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleText = () => setIsExpanded(!isExpanded);
  return (
    <section className="space-y-4">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-2xl font-bold">
          Book Cheap Hotels Online, Get Special Promo & Discount Only at
          Traveloka!
        </h2>

        <p className="mt-3 text-justify">
          As one of leading travel platforms in Southeast Asia, Traveloka
          provides a very complete inventory of hotels and various types of
          accommodation, ranging from domestic and overseas hotels. In addition
          to featuring numerous hotel promo, Traveloka simplifies the process of
          booking cheap hotel and affordable accommodations online, including
          locating hotels near you. Online hotel booking can be conveniently
          done via Traveloka website or through Traveloka App that can be
          installed on PlayStore and AppStore.
        </p>

        {isExpanded && (
          <div className="mt-3 text-justify">
            <p className="mb-4">
              To enjoy Traveloka coupon code, you can book hotels or find
              budget-friendly accommodations during Traveloka promo periods like
              Traveloka Flash Sale, double date promotions, and year end promo.
              Traveloka ensures a seamless travel experience by facilitating
              searches for nearby hotels and accommodations in popular
              Indonesian cities such as Bandung, Jakarta, Bali, Surabaya, Jogja,
              Medan, Lombok, and more. Traveloka also features renowned
              international hotels in destinations like Singapore, Bangkok,
              Japan, South Korea, Australia, Europe, and America.
            </p>
            <p>
              With partnerships exceeding 400,000, Traveloka enables users to
              find accommodations and hotels according to your needs and
              preferences. Traveloka also offers complete payment methods to
              provide easy payment during the online hotel booking process.
              Experience worry-free hotel and accommodation booking with
              Traveloka, book your nearest cheap hotel online today!
            </p>
            <h2 className="text-2xl font-bold mt-12 mb-4">
              Discover the Hotel Search Feature with Filters at Traveloka
            </h2>
            <p className="mb-4">
              Traveloka aims to be the leading app for booking hotels and
              flights, both in Indonesia and worldwide. With a focus on
              innovation, Traveloka introduces new products and features to
              improve your experience when finding the ideal hotel or
              budget-friendly accommodations for your trips. Here are some of
              the features Traveloka offers to help you discover the perfect
              hotel and accommodations:
            </p>
            <p className="mb-2 text-lg">
              <strong>1. Nearby Hotels Feature</strong>
            </p>
            <p className="mb-4">
              Traveloka offers a &quot;Hotels Near You&quot; feature,
              facilitating the discovery of hotels in close proximity to various
              locations such as tourist attractions, airports, and train
              stations. For instance, you can easily find hotels near Malioboro,
              hotels near Soekarno Hatta Airport, and other landmarks across
              Indonesia and internationally. As a renowned platform for budget
              accommodation, Traveloka also provides a Price Alerts feature,
              enabling convenient booking of affordable hotels. Choose Traveloka
              as your go-to solution for all your hotel reservation needs.
              Ensure to explore nearby hotels and accommodations that offer
              hotel vouchers on Traveloka. Enjoy Traveloka flash sale to secure
              discounted rates when booking hotels!
            </p>
            <p className="mb-2 text-lg">
              <strong>2. Price Filter Feature</strong>
            </p>
            <p className="mb-4">
              Traveloka&apos;s Price Filter feature simplifies the search and
              booking of cheap hotels near tourist destinations. Available on
              both Traveloka App and website, this feature allows users to
              filter hotels and accommodations based on their budget
              preferences.
            </p>
            <p className="mb-2 text-lg">
              <strong>3. View Map Feature</strong>
            </p>
            <p>
              You can also use the search feature via the View Map feature.
              Integrated with Google Maps, this feature provides a visual
              representation of hotel locations relative to nearby tourist
              attractions. Ensure to check for hotels marked with Easy Refund
              feature, offering flexibility in case of schedule changes (refund
              is subject to all applicable refund policies and may be different
              for each hotel). Traveloka also offers the PayLater payment
              option, allowing users to book vacations now and pay at a later
              date.
            </p>
            <h2 className="text-2xl font-bold mt-12 mb-4">
              Secure & Book the Best Hotels at Affordable Rates on Traveloka
            </h2>
            <p className="mb-2">
              Traveloka, known for its budget-friendly hotel booking services,
              ensures users receive the best rates right from the start of their
              search. This assurance provides peace of mind when booking hotels
              & accommodations, allowing you to check in without any worries.
            </p>
            <p className="mb-2">
              To make hotel stays even more affordable, Traveloka offers monthly
              promotions on cheap hotel rates. Simply open the Traveloka App to
              discover the latest deals, or subscribe to the Traveloka
              newsletter and visit the Promotions page for current discounts.
            </p>
            <p className="mb-2">
              Traveloka features various promotions, including price reductions,
              special rates, bank offers, and 0% interest installment plans. You
              can easily stay informed about these deals through the Traveloka
              website, Traveloka App, official social media channels, or
              newsletter.
            </p>
            <p className="mb-2">
              Additionally, you can save even more by earning Traveloka Points
              through various activities, such as booking without a coupon,
              using cashback offers, or completing missions. The more you use
              Traveloka, the more you can save big with Traveloka Points.
            </p>
            <p className="mb-2">
              Traveloka Points earned from your purchases can be redeemed for
              future bookings. To avoid missing out on enticing accommodation
              discounts, ensure that notifications are enabled in your Traveloka
              App. Planning your trip in advance can also help you secure the
              best rates. Confirm your travel dates and destination ahead of
              time to ensure a smooth booking experience. Use Traveloka App to
              easily check the availability of nearby hotels and reserve your
              stay.
            </p>
            <p className="mb-2">
              If you’re traveling out of town and need a flight, consider
              bundling your hotel and flight bookings with Traveloka. This
              package deal not only saves you money but also simplifies your
              travel arrangements by combining your accommodation and
              transportation needs with bundled packages offering lower rates
              per night.
            </p>
            <p>
              Traveloka provides the lowest prices compared to other travel
              platforms, making it an excellent choice for affordable vacations.
              With over 19,000 hotels in Indonesia and 266,000 hotels worldwide,
              whether you&apos;re planning a trip on a budget, enjoying a luxury
              stay, or booking a villa, Traveloka makes online hotel booking
              easy and convenient.
            </p>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            className="mt-4 text-gray-500"
            onClick={toggleText}
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </section>
  );
}
