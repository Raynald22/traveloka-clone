"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { useFlightArticleController } from "../../controllers/useFlightArticleController";
import { ArrowButtonSlider } from "@/shared/components/ArrowButtonSlider";
import { Container } from "@/shared/components/Container";

export default function HolidayArticle() {
  const { data, cardWidth, cardGap, numberCardVisible } =
    useFlightArticleController();

  return (
    <section className="bg-white pb-10">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Baca dan bangkitkan semangat liburanmu" />

          <ArrowButtonSlider
            cardWidth={cardWidth}
            cardGap={cardGap}
            numberCardVisible={numberCardVisible}
            dataArrayLength={data.length}
          >
            {data.toReversed().map((article, idx) => (
              <div
                key={idx}
                className="group relative rounded-lg overflow-hidden shadow-lg shrink-0"
                style={{ width: cardWidth }}
              >
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{article.title}</h3>
                  <p className="text-sm">{article.description}</p>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-xs">{article.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </ArrowButtonSlider>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="text-xs font-bold text-blue-300 hover:text-blue-400"
            >
              <span>Baca Artikel Inspirasi</span>
              <span aria-hidden className="text-lg leading-none">
                ➔
              </span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
