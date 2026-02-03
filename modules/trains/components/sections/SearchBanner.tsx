import Image from 'next/image'
import React from 'react'

export default function SearchBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-14" style={{width:'976px'}}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-xl md:text-xl font-bold leading-tight">
                        Book Official KAI Train Tickets Online in Traveloka
                    </h1>
                            <p className="mt-4 text-base md:text-base text-blue-100">
                    Reserve train tickets online with special price, complete schedules,
                    and official partner of PT KAI. Easy and secure transaction with
                    various payment options.
                    </p>
                </div>
            </div>
        </div>
    </section>
  )
}
