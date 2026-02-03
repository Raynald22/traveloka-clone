import React from 'react'
import DynamicColumnList from '../ui/DynamicColumnList';
import { POPULAR_TRAINS } from '../../models/popular-train.data';
import { PopularTrain } from '../../models/train.types';

interface PopularTrainsProps {
  trains: PopularTrain[];
}

export default function PopularTrains({trains}: PopularTrainsProps) {
  return (
    <section className="mx-auto max-w-5xl px-4" style={{width:'920px'}}>
      <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900">
        Popular Train
      </h2>

      <DynamicColumnList dataColumns={trains} repeat={3} />
    </section>
  );
}
