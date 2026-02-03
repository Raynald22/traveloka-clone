import React from 'react'

export default function TrainHeroBanner() {
    const onPrev = () => {
    console.log("Prev promo");
  };

  const onNext = () => {
    console.log("Next promo");
  };

  return (
    <section className="w-full bg-[#49b3e8] bg-[linear-gradient(180deg,rgba(0,160,255,0),rgba(7,112,205,1))] text-white" >
      <div className="max-w-5xl mx-auto pt-5 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mx-auto" style={{width:'976px'}}>
          
          <div className="content-center h-[230px] pr-5">
            <h1 className="mb-6 text-2xl md:text-2xl font-bold leading-7">
              Book Official KAI Train Tickets Online in Traveloka
            </h1>

            <p className="text-base md:text-base font-medium">
              Reserve train tickets online with special price, complete schedules,
              and official partner of PT KAI. Easy and secure transaction with
              various payment options. Book your ticket now in Traveloka.
            </p>
          </div>

          <div className="flex justify-center md:justify-end invisible">
            <div className="relative bg-blue-500 rounded-2xl p-6 w-full max-w-md shadow-lg">
              <span className="absolute top-4 left-4 text-xs bg-yellow-400 text-blue-900 font-bold px-3 py-1 rounded-full">
                YEAR END SALE
              </span>

              <h2 className="mt-8 text-2xl font-bold">
                30% OFF
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                Train Tickets + Cashback up to 150rb
              </p>

              <p className="mt-4 text-xs text-blue-200">
                Valid until 13 Dec – 5 Jan
              </p>
            </div>
          </div>

        </div>

        <div className="flex items-center justify-center text-white pt-6">

          <button
            onClick={onPrev}
            disabled={true}
            className="p-2 rounded-full hover:bg-white/20 transition mr-24 cursor-pointer
              disabled:opacity-40 disabled:hover:bg-transparent"
            aria-label="Previous promo"
          >
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <span className="text-xs md:text-xs font-medium">
            See more promos
          </span>

          <button
            onClick={onNext}
            disabled={true}
            className="p-2 rounded-full hover:bg-white/20 transition ml-24 cursor-pointer
              disabled:opacity-40 disabled:hover:bg-transparent"
            aria-label="Next promo"
          >
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>

        </div>
      </div>
    </section>  
  )
}
