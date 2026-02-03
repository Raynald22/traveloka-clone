import React, { useState } from 'react'
import { FAQS } from '../../models/faq.data'
import Faqs from '@/shared/components/Faq';

export default function KaiFaq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
      <section className="mx-2 md:mx-5 lg:mx-[55px] mb-6">
        <div className="py-10">
          <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900">
            KAI Frequently Asked Questions (FAQ)
          </h2>
        </div>

        <div>
          {FAQS.map((item, index) => (
            <Faqs key={item.id} faq={item} index={index} />
          ))}
        </div>
      </section>
    );
}
