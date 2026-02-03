import WhyCard from "./ui/WhyCard";
import extensiveAccommodationIcon from "@/assets/images/extensive-accommodation.png";
import easyPaymentIcon from "@/assets/images/easy-payment.png";
import loyaltyProgramIcon from "@/assets/images/loyalty-program.png";
import moreComfortIcon from "@/assets/images/more-comfort.png";
import guestReviewsIcon from "@/assets/images/guest-reviews.png";


export default function WhyTraveloka() {
  return (
    <section className="space-y-4">
      <div className="container mx-auto">
        <h2 className="text-center text-2xl font-bold pb-8">
          Why book with Traveloka?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <WhyCard
            icon={extensiveAccommodationIcon}
            title="Extensive Accommodation Options"
            description="Your choice of hotels, villas, resorts, apartments, glamping, from budget to luxury!"
          />

          <WhyCard
            icon={easyPaymentIcon}
            title="Easy and Flexible Payment Options"
            description="Choose convenience with Pay at Hotel and save even more with PayLater."
          />

          <WhyCard
            icon={loyaltyProgramIcon}
            title="Customer Loyalty Program"
            description="Up your Traveloka Priority level to earn amazing benefits and special perks."
          />

          <WhyCard
            icon={moreComfortIcon}
            title="More Comfort with Clean Accommodation"
            description="Following government-approved health and safety standards."
          />

          <WhyCard
            icon={guestReviewsIcon}
            title="Real Guest Reviews"
            description="Millions verified reviews from guests who stay at Traveloka!"
          />
        </div>
      </div>
    </section>
  );
}
