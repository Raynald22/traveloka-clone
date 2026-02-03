import { Icon } from "@/shared/components/Icon";

export function SelectFlightsSearchForm({
  label,
  icon,
  selectType,
}: {
  label: string;
  icon?: "user" | "seat";
  selectType: "checkbox" | "dropdown";
}) {
  return (
    <button
      type="button"
      className="flex h-10 items-center gap-2 rounded-xl bg-white text-xs font-semibold text-[#0194F3] hover:border-[#0194F3] transition cursor-pointer"
    >
      {selectType === "checkbox" && (
        <>
          <input
            id="checkbox"
            type="checkbox"
            className="h-4 w-4 border-2 border-[#0071ce] checked:bg-[#d4f9d1] checked:border-[#0071ce] checked:focus:ring-0 focus:outline-none cursor-pointer"
          />
          {icon && <Icon name={icon} className="h-4 w-4 text-[#0071ce]" />}
          <label
            htmlFor="checkbox"
            className="whitespace-nowrap cursor-pointer text-[#0071ce]  peer-checked:text-[#0071ce]"
          >
            {label}
          </label>
        </>
      )}

      {selectType === "dropdown" && (
        <>
          {icon && <Icon name={icon} className="h-4 w-4 text-[#0194F3]" />}

          <label className="whitespace-nowrap">{label}</label>

          <Icon name="chevronDown" className="ml-2 h-4 w-4 text-zinc-500" />
        </>
      )}
    </button>
  );
}
