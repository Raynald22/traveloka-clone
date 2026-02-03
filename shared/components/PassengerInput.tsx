import { Icon, IconName } from '@/shared/components/Icon';
import { useClickOutside } from '@/shared/hooks';
import { IconNode, User } from 'lucide-react';
import React, { useRef, useState } from 'react'

type OptionItem = {
  label: number;
  value: number;
};

type Props = {
  icon: IconName;
  options: OptionItem[];
  subLabel: string;
  value: number;
  onChange: (value: number) => void;
};

export default function PassengerInput({icon, options, subLabel, value, onChange}: Props) {
  const [open, setOpen] = useState(false);
  const passangerRef = useRef<HTMLDivElement>(null);

  useClickOutside(passangerRef, () => setOpen(false), open)
  
  return (
    <>
    <div ref={passangerRef} className="relative">
        <button
        onClick={() => setOpen(!open)}
        className={`flex items-center w-full h-[35px] rounded-lg border-1 gap-2
          ${open ? "border-[#0870CD]" : "border-[#b4b4b4]"}
        `}
      >
        <div className="flex items-center justify-center w-8 h-full border-r border-[#b4b4b4]">
          <Icon name={icon} className="w-5 h-5 text-gray-500" />
        </div>

        <span className="font-medium color-[#03121a]">{value}</span>
      </button>

      {open && (
        <div className="absolute top-full mt-0 z-10 w-full rounded-xl bg-white shadow-lg overflow-hidden
        transition-all duration-200 origin-top scale-95 animate-in">
          {options.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onChange(item.value);
                setOpen(false);
              }}
              className="flex items-center w-full p-2 gap-2 text-lg hover:bg-gray-50"
            >

              {value === item.value ? (
                <span className="w-2 h-2 rounded-full bg-[#0870CD]" />
              ) : (<span className="w-2 h-2" />)}
              <span>{item.value}</span>
            </button>
          ))}
        </div>
      )}
    </div>&nbsp;
    <span className="text-xs text-[#687176] px-1 leading-none">{subLabel}</span>
    </>
  )
}
