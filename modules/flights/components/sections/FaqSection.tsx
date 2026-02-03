"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { useFlightFaqController } from "../../controllers/useFlightFaqController";
import { Container } from "@/shared/components/Container";

export default function FAQSection() {
  const { data, handleToggle, activeIndex } = useFlightFaqController();

  return (
    <section className="bg-white pb-10">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Pertanyaan Sering Diajukan Terkait Tiket Pesawat" />

          <div className="mt-8 space-y-4">
            {data.map((faq, idx) => (
              <div key={idx} className="border-b border-slate-200">
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left py-3 px-4 text-lg font-semibold text-slate-900"
                >
                  {faq.question}
                </button>
                {activeIndex.includes(idx) && (
                  <div
                    className="px-4 pb-4 text-slate-600 text-lg"
                    onClick={() => handleToggle(idx)}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
