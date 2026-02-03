"use client";
import { Navbar } from "@/shared/components/Navbar";
import TrainHeroBanner from "./sections/TrainHeroBanner";
import TrainSearchForm from "./sections/TrainSearchForm";
import { Container } from "@/shared/components/Container";
import { Footer } from "@/shared/components/Footer";
import TrainOfficialPartner from "./sections/TrainOfficialPartner";
import PaymentPartners from "@/modules/hotels/components/sections/PaymentPartners";
import BookTrainTicketsBenefit from "./sections/BookTrainTicketsBenefit";
import KaiFaq from "./sections/KaiFaq";
import PopularTrainRoutes from "./sections/PopularTrainRoutes";
import PopularTrains from "./sections/PopularTrains";
import PopularStations from "./sections/PopularStations";
import PopularDestinations from "./sections/PopularDestinations";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import Articles from "../../../shared/components/Articles";
import { BOOK_TRAIN_TICKET_ARTICLE as kaiArticle } from "../models/book-train-ticket-article.data";
import { WHOOSH_ARTICLE as whooshArticle } from "../models/whoosh-article.data";
import { useMswReady } from "@/shared/providers/MswProvider";
import { useGetPopularStationsQuery, useGetPopularTrainsQuery } from "../services/trains.services";

export function TrainsPage() {

  const mswReady = useMswReady();
  const { data: stationsData, isLoading: stationsLoading } = useGetPopularStationsQuery(undefined, { skip: !mswReady });
  const stations = stationsData?.data ?? [];
  const { data: trainsData, isLoading: trainsLoading } = useGetPopularTrainsQuery(undefined, { skip: !mswReady });
  const trains = trainsData?.data ?? [];

  return (
      <div className="min-h-dvh bg-white text-zinc-900">
        <Navbar />

        <main className="pb-10">
          <TrainHeroBanner />

          <Container>
            <ErrorBoundary>
              <div className="w-4/5 mx-auto -mt-10 mb-12">
                <TrainSearchForm />
              </div>
            </ErrorBoundary>

            <ErrorBoundary>
              <Articles title={kaiArticle.title} content={kaiArticle.content}/>
            </ErrorBoundary>

            <ErrorBoundary>
              <Articles title={whooshArticle.title} content={whooshArticle.content}/>
            </ErrorBoundary>

            <hr className="border-t-1 border-zinc-200 w-4/5 mx-auto" />
            <ErrorBoundary>
              <div className="py-14">
                <TrainOfficialPartner/>
              </div>
            </ErrorBoundary>

            {/* <hr className="border-t-1 border-zinc-200 w-4/5 mx-auto" /> */}
            <ErrorBoundary>
            <div className="w-4/5 mx-auto">
              {/* Pakai section Payment Partners dari Hotel Page */}
              <PaymentPartners />
            </div>
            </ErrorBoundary>

            {/* <hr className="border-t-1 border-zinc-200 w-4/5 mx-auto" /> */}
            <ErrorBoundary>
            <div className="">
              <BookTrainTicketsBenefit />
            </div>
            </ErrorBoundary>

            <ErrorBoundary>
            <div>
              <KaiFaq />
            </div>
            </ErrorBoundary>

            <ErrorBoundary>
            <div>
              <PopularTrainRoutes />
            </div>
            </ErrorBoundary>

            <ErrorBoundary>            
            <div className="py-14">
              <PopularDestinations />
            </div>
            </ErrorBoundary>

            <ErrorBoundary>
            <div className="py-14">
              <PopularTrains trains={trains} />
            </div>
            </ErrorBoundary>

            <ErrorBoundary>
            <div className="py-14">
              <PopularStations stations={stations} />
            </div>
            </ErrorBoundary>

          </Container>
        
        </main>

        <Footer />
      </div>
  );
}
