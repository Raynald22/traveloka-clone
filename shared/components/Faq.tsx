import { Faq } from '@/modules/trains/models/train.types';
import React, { useState } from 'react'

type Props = {
    faq: Faq;
    index: number
}

export default function Faqs({faq, index}: Props) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const isOpen = openIndex === index;
    
  return (
    <div key={index}>
      <button
        onClick={() => setOpenIndex(isOpen ? null : index)}
        className="flex w-full items-center justify-between py-4 text-left"
        style={{ borderBottom: "1px solid #F2F3F3" }}
      >
        <span className="text-xl text-zinc-900">{faq.question}</span>

        <svg
          // className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && faq.answer && (
        <div
          className="px-4 py-3 rounded-md text-base font-medium text-zinc-700"
          style={{ backgroundColor: "#FBFCFF" }}
        >
          {faq.answer}
        </div>
      )}
    </div>
  );
}

{/* EXAMPLE USAGE
{FAQS.map((item, index) => (
  <Faqs faq={item} index={index} />
))}
*/}
