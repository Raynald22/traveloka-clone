"use client";

import Image from "next/image";

export interface Partner {
  name: string;
  logo?: string;
  description?: string;
}

export interface PartnerSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  partners: Partner[];
  className?: string;
}

export default function PartnerSection({
  title,
  subtitle,
  description,
  partners,
  className = "",
}: PartnerSectionProps) {
  return (
    <section className={`space-y-4 ${className}`}>
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          {/* LEFT: Text Content */}
          <div className="lg:w-1/3">
            <h2 className="text-2xl font-bold">{title}</h2>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            <p className="mt-4 font-medium leading-relaxed">{description}</p>
          </div>

          {/* RIGHT: Logo */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
              {partners.map((partner, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center p-2"
                  title={partner.name}
                >
                  {partner.logo ? (
                    <div className="flex justify-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={80}
                        height={60}
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-12 w-12 md:h-16 md:w-16 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-gray-500 font-bold text-sm">
                        {partner.name?.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
