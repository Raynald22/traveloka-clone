import React from 'react'
import { Destination } from '../../modules/trains/models/train.types';
import Image from 'next/image';

type Props = {
  destination: Destination;
};

export default function DestinationCard({ destination }: Props) {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 4,
        overflow: "hidden",
        height: 158,
      }}
    >
      <Image  
        src={destination.image}
        alt={destination.name}
        fill
        style={{ objectFit: "cover" }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5), rgba(0,0,0,0.1))",
        }}
      />

      {/* Title */}
      <span
        className="inset-0 flex items-center justify-center"
        style={{
          position: "absolute",
          color: "#fff",
          fontSize: 16,
          fontWeight: 700,
          lineHeight: 24,
        }}
      >
        {destination.name}
      </span>
    </div>  )
}


{/* EXAMPLE USAGE
{DESTINATIONS.map((item) => (
  <DestinationCard destination={item} />
))}
*/}
