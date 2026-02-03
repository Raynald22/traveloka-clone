import React from 'react'

export default function TimeFilterDropdown() {
    const options = [
    {
      label: 'Night – Morning',
      time: '00:00 - 06:00',
    },
    {
      label: 'Morning – Noon',
      time: '06:00 - 12:00',
    },
    {
      label: 'Noon – Evening',
      time: '12:00 - 18:00',
    },
    {
      label: 'Evening – Night',
      time: '18:00 - 00:00',
    },
  ];

  return (
    <div className="absolute left-0 mt-2 min-w-[260px] min-h-[188px] rounded-md bg-white shadow-[0px_4px_10px_rgba(3,18,26,0.15)] pt-4 z-50">
      <h3 className="text-base font-bold text-[#03121a] px-4 leading-5">
        Departure Time
      </h3>

      <div className="grid grid-cols-2 gap-x-3 px-4 pb-4">
        {options.map((item) => (
          <button
            key={item.time}
            className="
              text-left rounded-md bg-[#f7f9fa] p-2 mt-3 min-w-[112px]
              transition border-transparent cursor-pointer
            "
          >
            <p className="text-center text-xs font-medium text-[#687176]">{item.label}</p>
            <p className="text-sm font-bold text-[#0194f3] leading-4">
              {item.time}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
