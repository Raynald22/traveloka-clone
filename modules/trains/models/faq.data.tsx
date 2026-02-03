import { Faq } from "./train.types"

export const FAQS: Faq[] = [
    {
        id: "FAQ-1",
        question: "How to buy a train ticket at Traveloka?",
        answer: (
            <>
                <p className="mt-2 mb-4 ">
                    Buy your train ticket at Traveloka by following these steps:
                </p>
                <ul className="list-disc space-y-3 pl-6 mb-6 mt-4">
                    <li>
                        Tap Train on your homepage. Fill in the routes, departure and return
                        dates, and the number of passengers, then tap Search.
                    </li>
                    <li>
                        You will see the train names, classes, and departure times. Select
                        one that fits your preferences.
                    </li>
                    <li>
                        Fill in the required details, such as Contact Details and Passenger
                        Details.
                    </li>
                    <li>
                        You can choose your seat by tapping on Select Seat. Then, tap
                        Continue to Payment to make your payment. Please review your details
                        before making your payment. Keep in mind that your payment must be
                        made in the exact amount as stated on the invoice to the last three
                        digits.
                    </li>
                </ul>
            </>
        ),
    },
    {
        id: "FAQ-2",
        question: "How to confirm my booking?",
        answer: (
            <p>
                Your booking is confirmed as soon as you receive your e-ticket, which
                contains a booking code from PT Kereta Api Indonesia. You should be able
                to find your e-ticket in your email, SMS, and on <b>My Booking.</b>
            </p>
        ),
    },
    {
        id: "FAQ-3",
        question: "How to use a train e-ticket?",
        answer: (
            <>
                <p className="mb-3">
                    On the day of your departure, you have to bring your Traveloka
                    e-ticket to the departure station. Please make sure to arrive at the
                    station at the latest 60 minutes before your departure schedule. Upon
                    your arrival at the station, please follow these steps:
                </p>
                <ul className="list-disc space-y-3 pl-5">
                    <li>Go to the check-in machine.</li>
                    <li>
                        Open <b>My Booking</b> on your Traveloka App and find your e-ticket.
                    </li>
                    <li>Enter the booking code or scan the barcode at the machine.</li>
                    <li>Print your boarding pass.</li>
                </ul>
            </>
        ),
    },
    {
        id: "FAQ-4",
        question:
            "Can I cancel or get a refund for my train booking? How to do it?",
        answer: (
            <p>
                Yes, you can manage to cancel or get a refund for your train ticket, for
                further information,&nbsp;
                <a
                    href="https://www.traveloka.com/en-id/help/train/train-info/train-cancellation/can-i-cancel-a-confirmed-booking-and-get-a-refund"
                    className="font-bold underline"
                    style={{ color: "#0071CE" }}
                >
                    you can learn it here
                </a>
                .
            </p>
        ),
    },
    {
        id: "FAQ-5",
        question: "How to reroute or reschedule my train booking?",
        answer: (
            <p>
                PT KAI requires reschedule or reroute requests to be made in person at
                any of the selected stations for verification purposes. For further
                information,&nbsp;
                <a
                    href="https://www.traveloka.com/en-id/help/train/train-info/train-cancellation/how-to-reschedule-or-reroute-my-train-booking"
                    className="font-bold underline"
                    style={{ color: "#0071CE" }}
                >
                    you can find it here
                </a>
                .
            </p>
        ),
    },
    {
        id: "FAQ-6",
        question: "When is the best time to buy cheap train tickets?",
        answer: (
            <p>You can get cheaper train tickets if you purchase them within two hours before departure. However, this offer may not be available for all routes or schedules, and discounted tickets are limited.</p>
        )
    },
    {
        id: "FAQ-7",
        question: "Can I travel by train without an ID card?",
        answer: (
            <p>Passengers must show an ID before boarding. While a KTP (Indonesian ID card) is preferred, other forms of identification that include personal details and a photo can also be used if a KTP is not available.</p>
        )
    },
    {
        id: "FAQ-8",
        question: "Can train tickets be used by someone else?",
        answer: (
            <p>Train tickets are valid only for the named passenger and cannot be transferred or used for a different schedule, train number, or departure time from what is stated on the ticket.</p>
        )
    },
    {
        id: "FAQ-9",
        question: "What is the baggage allowance on the train?",
        answer: (
            <p>Passengers are allowed to bring up to 20 kg of baggage without extra charges. Baggage exceeding this limit will incur additional fees.</p>
        )
    },
    {
        id: "FAQ-10",
        question: "What are the baggage fees on the train?",
        answer: (
            <p>Excess baggage fees are Rp 10,000/kg for executive class, Rp 6,000/kg for business class, and Rp 2,000/kg for economy class.</p>
        )
    },
];
