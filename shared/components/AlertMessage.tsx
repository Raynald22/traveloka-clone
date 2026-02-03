import React from 'react'

type Props = {
    title: string;
    message: string;
    open: boolean;
    onClose: () => void;
}

export default function AlertMessage({title, message, open, onClose}: Props) {
      if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div className="relative rounded-md bg-white p-6 shadow-xl">
        <h3 className="text-md font-black text-[#03121A]">
          {title}
        </h3>

        <p className="mt-3 text-md font-medium text-[#687176]">
          {message}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#0194F3] px-6 py-2 font-bold text-white hover:bg-[#007CE8] w-[100px]"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  )
}
