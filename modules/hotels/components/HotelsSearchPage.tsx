"use client";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";
import { SearchBar } from "./sections/SearchBar";
import ExploreOnMap from "./sections/ExploreOnMap";
import CardDisplaySetting from "./sections/CardDisplaySetting";
import RecentFilter from "./sections/RecentFilter";
import PriceRange from "./sections/PriceRange";
import PopularFilter from "./sections/PopularFilter";
import Neighborhoods from "./sections/Neighborhoods";
import PromoAndDiscount from "./sections/PromoAndDiscount";
import StarRating from "./sections/StarRating";
import GuestRating from "./sections/GuestRating";
import AccommodationType from "./sections/AccommodationType";
import PopularFacilities from "./sections/PopularFacilities";
import MoreFlexibility from "./sections/MoreFlexibility";
import UniqueFacilities from "./sections/UniqueFacilities";
import RoomFacilities from "./sections/RoomFacilities";
import TravelokaPicks from "./sections/TravelokaPicks";
import SearchHotelBanner from "./sections/SearchHotelBanner";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/shared/stores";
import { setViewMode } from "@/modules/hotels/store/searchHotelSlice";
import HotelsListView from "./sections/HotelsListView";
import HotelsGridView from "./sections/HotelsGridView";
import { HOTEL_SEARCH_DATA } from "@/modules/hotels/models/hotelSearch.data";
import { useMswReady } from "@/shared/providers/MswProvider";
import { useGetHotelSearchQuery } from "../services/hotels.service";

export default function HotelsSearchPage() {
  const dispatch = useDispatch();
  const viewMode = useSelector((state: RootState) => state.searchHotel.viewMode);

  const mswReady = useMswReady();
  const { data, isLoading, error } = useGetHotelSearchQuery(undefined, { skip: !mswReady });
  const hotels = data?.data.entries.map((entry) => entry.data) ?? [];
  // Filter only hotel entries
  // const hotels = HOTEL_SEARCH_DATA.data.entries
  //   .filter(entry => entry.contentType === "HOTEL")
  //   .map(entry => entry.data);

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar sticky={false} />
      <main>
        <div className="flex flex-col bg-[#F7F9FA] pb-14 min-w-[1280px]">
          <ErrorBoundary>
            <SearchBar />
          </ErrorBoundary>
          <div className="flex flex-col items-stretch relative w-[1280px] mx-auto my-auto pt-6">
            <div className="flex flex-row items-stretch justify-center w-full mx-auto my-auto gap-4 flex-1 relative">
              {/* left side */}
              <div className="flex flex-col items-stretch flex-1 gap-3 w-[250px] max-w-[250px] relative">
                <ExploreOnMap />
                <div className="flex flex-col items-stretch flex-1 gap-y-3 relative">
                  <RecentFilter />
                  <div className="flex flex-col items-stretch gap-y-3">
                    <PriceRange />
                    <PopularFilter />
                    <Neighborhoods />
                    <PromoAndDiscount />
                    <StarRating />
                    <GuestRating />
                    <AccommodationType />
                    <PopularFacilities />
                    <MoreFlexibility />
                    <UniqueFacilities />
                    <RoomFacilities />
                    <TravelokaPicks />
                  </div>
                </div>
              </div>

              {/* right side - page content */}
              <div className="flex flex-col gap-3 w-[966px] shrink-0 relative">
                <CardDisplaySetting
                  viewMode={viewMode}
                  setViewMode={(mode) => dispatch(setViewMode(mode))}
                  totalProperties={HOTEL_SEARCH_DATA.data.numOfHotels}
                />
                <SearchHotelBanner />
                {viewMode === 'list' ? <HotelsListView hotels={hotels} /> : <HotelsGridView />}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
