import { TimeSlot } from "../../models/timeSlot";
import { TimeRangeCard } from "./TimeRangeCard";

const TIME_SLOTS: TimeSlot[] = [
  { id: "night_morning", label: "Night to Morning", range: "00:00 - 06:00" },
  { id: "morning_noon", label: "Morning to Noon", range: "06:00 - 12:00" },
  { id: "noon_evening", label: "Noon to Evening", range: "12:00 - 18:00" },
  { id: "evening_night", label: "Evening to Night", range: "18:00 - 24:00" },
];

export function TimeFilterSegment({
  title,
  value,
  onChange,
}: {
  title: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  function toggle(id: string) {
    onChange(
      value.includes(id)
        ? value.filter((v) => v !== id)
        : [...value, id]
    );
  }

  return (
    <div className="py-[20px] border-b border-b-[#f2f3f3]">
      <div className="mb-3 text-[16px] font-semibold text-[#03121a]">
        {title}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {TIME_SLOTS.map((slot) => (
          <TimeRangeCard
            key={slot.id}
            label={slot.label}
            range={slot.range}
            active={value.includes(slot.id)}
            onClick={() => toggle(slot.id)}
          />
        ))}
      </div>
    </div>
  );
}
