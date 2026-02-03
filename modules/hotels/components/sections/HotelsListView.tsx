import { Tooltip } from "@/shared/components/Tooltip";
import { Icon } from "@/shared/components/Icon";
import Image from "next/image";
import { Hotel } from "@/modules/hotels/models/hotel.types";
import { formatPrice, formatReviewCount } from "@/modules/hotels/utils/formatters";

interface HotelsListViewProps {
  hotels?: Hotel[];
}

export default function HotelsListView({ hotels = [] }: HotelsListViewProps) {

  return (
    <div className="flex flex-col items-stretch cursor-default">
      <div className="flex flex-col shrink-0 border-0 pb-4">
        <div className="flex flex-col shrink-0 w-full border-0 gap-3">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="antialiased">
              <div className="flex flex-col select-none">
                <div className="flex items-stretch w-full min-h-[226px] rounded-lg bg-white gap-4 shadow-sm cursor-pointer">
                  {/* photo */}
                  <div className="flex flex-col w-[300px] gap-y-0.5 z-10 relative">
                    <div
                      tabIndex={0}
                      className="flex flex-col flex-1 cursor-pointer bg-[#f2f3f3] rounded-tl-[6px] h-[161px] relative overflow-hidden group"
                    >
                      <Image
                        src={hotel.imageUrl}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                        priority={false}
                      />
                    </div>
                    <div className="absolute top-2 right-2 z-60 cursor-pointer">
                      <Tooltip text="Save This Item">
                        <Icon
                          name="bookmark"
                          className="text-[#EFF1F2] h-6 w-6 drop-shadow-md"
                        />
                      </Tooltip>
                    </div>

                    <div className="flex flex-row items-center shrink-0 overflow-hidden gap-x-0.5 h-16 rounded-bl-[6px]">
                      {hotel.imageUrls.slice(1, 4).map((src, idx) => (
                        <div
                          key={idx}
                          tabIndex={0}
                          className="flex flex-col flex-1 h-16 relative"
                        >
                          <Image
                            src={src}
                            alt={`Thumbnail ${idx + 1}`}
                            fill
                            className="object-cover cursor-pointer select-none"
                          />
                          {idx === 2 && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/75 cursor-pointer select-none">
                              <span className="text-xs font-medium text-white text-center">
                                See Photos
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* description */}
                  <div className="flex flex-col flex-1 justify-between py-3">
                    <div className="flex flex-col min-w-0">
                      <div className="flex flex-1 justify-between gap-x-1 min-w-0">
                        <h3 className="cursor-pointer select-none text-[#242628] font-semibold leading-5 text-base">
                          {hotel.displayName}
                        </h3>

                        <div className="flex flex-col items-end shrink-0 cursor-pointer select-none gap-0.5">
                          <div className="flex items-center gap-x-1">
                            <span className="text-blue-600 text-xs font-black leading-4">
                              {hotel.reviewSummary.ugcReviewSummary.userRating}/
                              {hotel.reviewSummary.ugcReviewSummary.maxUserRating}
                            </span>
                            <span className="text-blue-600 text-xs font-medium leading-4">
                              {hotel.reviewSummary.ugcReviewSummary.userRatingInfo}
                            </span>
                          </div>
                          <span className="text-gray-500 text-xs font-medium leading-4">
                            ({formatReviewCount(hotel.reviewSummary.ugcReviewSummary.numReviews)} reviews)
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-start mt-2 gap-2">
                        {/* Badges */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center px-1 py-0.5 rounded gap-x-1 bg-[#ECF8FF]">
                            <Image
                              src={hotel.accomPropertyTypeDisplay.iconUrl}
                              width={12}
                              height={12}
                              alt="icon"
                            />
                            <span className="text-[#0264C8] text-xs font-semibold leading-4">
                              {hotel.accomPropertyType}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: parseInt(hotel.starRating) }).map((_, i) => (
                              <Icon
                                key={i}
                                name="star"
                                className="w-3 h-3 text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-1">
                          <Icon
                            name="location"
                            className="w-3 h-3 text-gray-400"
                          />
                          <span className="text-sm font-medium text-[#031222]">
                            {hotel.region}
                          </span>
                        </div>

                        {/* Features */}
                        <div className="flex flex-col gap-1 mt-1">
                          {hotel.hotelFeatures.slice(0, 1).map((feature, idx) => (
                            <div key={idx} className="inline-flex px-1 py-[3px] rounded" style={{ backgroundColor: feature.backgroundColor }}>
                              <span className="text-[10px] font-semibold truncate" style={{ color: feature.textColor }}>
                                {feature.text}
                              </span>
                            </div>
                          ))}
                          {hotel.hotelInventorySummary.hasFreeCancellationRooms && (
                            <div className="flex items-center gap-1">
                              <Icon
                                name="check"
                                className="w-3 h-3 text-[#10C478]"
                              />
                              <span className="text-[12px] font-medium text-[#00875A]">
                                Free Cancellation
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* price */}
                  <div className="flex flex-col w-[200px] px-4 py-3 justify-between items-end shadow-sm relative">
                    <div className="flex flex-col relative z-0"></div>
                    <div className="flex flex-col w-full antialiased">
                      <div className="flex flex-col items-end">
                        <div className="text-sm leading-5 font-medium text-gray-500 line-through decoration-2 text-right">
                          {formatPrice(hotel.hotelInventorySummary.strikethroughRateDisplay.totalFare.amount)}
                        </div>
                        <div className="inline font-bold text-xl leading-6 text-right text-[#FF5E1F] mt-1">
                          {formatPrice(hotel.hotelInventorySummary.cheapestRateDisplay.totalFare.amount)}
                        </div>
                        <div className="flex flex-col h-4 overflow-hidden mt-1">
                          <div className="inline text-xs leading-4 font-medium text-right text-[#707577]">
                            Include taxes & fees
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end mt-4">
                        <button
                          type="button"
                          className="flex flex-row items-center justify-center px-3 py-2 rounded-lg bg-[#FF5E1F] cursor-pointer select-none touch-manipulation focus:outline-none transition-colors hover:bg-[#DF440F]"
                        >
                          <span className="text-sm leading-4 font-bold text-white text-center truncate">
                            Select Room
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
