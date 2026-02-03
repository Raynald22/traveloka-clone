import React from 'react'
import { BENEFIT_FEATURES } from '../../models/benefit-feature.data'
import KeyBenefits from '@/shared/components/KeyBenefits';


export default function BookTrainTicketsBenefit() {

  return (
     <section className="pt-10">
      <div className="mx-auto px-4" >
        <div className="mb-6">
          <h2 className="text-center text-2xl font-bold text-zinc-900" style={{marginBottom:'5px'}}>
            Why book train tickets with Traveloka?
          </h2>
        </div>

        <div className="w-4/5 mx-auto">
          {BENEFIT_FEATURES.map((item, index) => (  
            <KeyBenefits key={item.title} benefit={item} index={index}/>
          ))}
        </div>
      </div>
    </section>
  )
}
