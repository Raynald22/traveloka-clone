import { Icon } from "@/shared/components/Icon";

export function SelectPill({ label, icon }: { label: string; icon: "user" | "seat" }) {
  return (
    <button
      type="button"
      className="flex h-10 items-center gap-2 rounded-xl bg-white border border-zinc-200 px-4 text-sm font-semibold text-zinc-900 hover:border-[#0194F3] transition"
    >
      <Icon name={icon} className="h-4 w-4 text-[#0194F3]" />
      <span className="whitespace-nowrap">{label}</span>
      <Icon name="chevronDown" className="ml-2 h-4 w-4 text-zinc-500" />
    </button>
  );
}
