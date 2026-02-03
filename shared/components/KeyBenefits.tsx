import { BenefitFeature } from '@/modules/trains/models/benefit-feature.type';
import Image from 'next/image'
import React from 'react'

type Props = {
    benefit: BenefitFeature,
    index: number
}

export default function KeyBenefits({benefit, index}: Props) {
  return (
     <div
          key={index}
          className={`flex flex-col items-center gap-10 md:flex-row ${
            benefit.align === "right" ? "md:flex-row-reverse" : ""
          }`}
        >
          <div
            className="flex w-40 shrink-0 justify-center py-8"
            style={{ marginLeft: "8.33333%" }}
          >
            <Image
              src={benefit.icon}
              alt={benefit.title}
              width={140}
              height={204}
              className="px-3"
            />
          </div>

          <div className="max-w-xl" style={{ marginLeft: "8.33333%" }}>
            <h3 className="mb-2 text-xl font-bold text-zinc-900">
              {benefit.title}
            </h3>
            <p className="text-base font-medium leading-relaxed text-zinc-600 mt-2 mb-4">
              {benefit.description}
            </p>
          </div>
        </div>
  );
}

{/* EXAMPLE USAGE
{BENEFIT_FEATURES.map((item, index) => (  
    <KeyBenefits benefit={item} index={index}/>
))}
*/}
