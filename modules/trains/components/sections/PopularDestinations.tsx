import React from 'react'
import { DESTINATIONS } from '../../models/destinations.data';
import DestinationCard from '../../../../shared/components/DestinationCard';


export default function PopularDestinations() {
  return (
      <section className="mx-auto max-w-5xl px-4" style={{width:'920px'}}>
          <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900">
            Destinasi Terpopuler
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {DESTINATIONS.map((item, index) => (
              <DestinationCard key={index} destination={item} />
            ))}
          </div>
    
        </section>
  )
}
