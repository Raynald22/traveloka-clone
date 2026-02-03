"use client";
import DynamicColumnList from '../ui/DynamicColumnList'
import { PopularStation } from '../../models/train.types'

interface PopularStationsProps {
  stations: PopularStation[];
}

export default function PopularStations({stations}: PopularStationsProps) {
  return (
    <section className="mx-auto max-w-5xl px-4" style={{width:'920px'}}>
          <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900">
            Popular KAI Station
          </h2>
    
          <DynamicColumnList dataColumns={stations} repeat={3} />
        </section>
  )
}
