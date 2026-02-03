import { Icon } from "@/shared/components/Icon";

type DetailTransitInfo = {
  time: string;
  title: string;
  subtitle: string[];
  info?: string;
  iconName: string;
  location: string;
};

export function SearchPageFlightCardDetailTransitInfo({
  location,
  title,
  subtitle,
  info,
  iconName,
  time,
}: DetailTransitInfo) {
  return (
    <div className="grid my-[12px] w-full rounded-[4px] bg-linear-to-r from-[rgb(247,252,222,100%)] to-[rgb(255,255,255,0%)]">
      <div className="mx-[12px] mt-[12px]">
        <div className="flex mb-[6px]">
          <div className="flex-1 grid">
            {info && (
              <div className="mb-[6px] flex items-center">
                <Icon name="info" size={12} className="text-[rgb(0,113,206)]" />
                <div className="ml-[5px] pr-[8px]  text-[rgb(0,113,206)] text-[12px] font-bold">
                  {info}
                </div>
              </div>
            )}
            <div className="text-[rgb(36,38,40)] text-[14px] font-bold">
              {location}
            </div>
          </div>

          <div className="flex flex-none items-center ">
            <Icon name="clock" size={16} />
            <div className="ml-[5px] text-[rgb(36,38,40)] text-[12px] font-bold w-[82px]">
              {time}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-[12px] mb-[12px]">
        <div className="my-[4px] grid">
          <div className="flex content-start items-center">
            <div className="mr-[4px] ">
              <Icon name="luggage" size={12} />
            </div>
            <div className="text-[rgb(36,38,40)] text-[12px] font-bold text-left">
              {title}
            </div>
          </div>
          {subtitle.length > 1 ? (
            <div className="text-[rgb(112,117,119)] text-[12px] font-medium mt-[4px] ml-[4px] text-left">
                <ul className="ml-[16px] list-disc">
                    {subtitle.map((s) => (
                        <li key={s}>{s}</li>
                    ))}
                </ul>
            </div>
          ):(
            <div className="text-[rgb(112,117,119)] text-[12px] font-medium mt-[4px] ml-[4px] text-left">
              {subtitle[0]}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
