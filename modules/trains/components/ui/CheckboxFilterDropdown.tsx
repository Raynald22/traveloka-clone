import Checkbox from "./Checkbox";


interface Props {
  items: string[];
  value: string[];
  onChange: (value: string[]) => void;
}


export default function CheckboxFilterDropdown({ items, value, onChange }: Props) {
  function toggleItem(item: string) {
    if (value.includes(item)) {
      onChange(value.filter((v) => v !== item));
    } else {
      onChange([...value, item]);
    }
  }

  return (
    <div className="absolute left-0 mt-2 min-w-[260px] min-h-[188px] rounded-md bg-white shadow-[0px_4px_10px_rgba(3,18,26,0.15)] pt-4 z-50">
      <h3 className="text-base font-bold text-[#03121a] px-4 leading-5">
        Class
      </h3>

      <div className="px-4 py-3">
        {items.map((item) => (
        <Checkbox
          key={item}
          label={item}
          checked={value.includes(item)}
          onChange={() => toggleItem(item)}
        />
      ))}
      </div>
    </div>
  );
}


