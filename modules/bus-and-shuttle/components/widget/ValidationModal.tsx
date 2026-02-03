"use client";

import { useEffect } from "react";

interface ValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
}

export function ValidationModal({
  isOpen,
  onClose,
  title,
  description,
}: ValidationModalProps) {
  // Handle ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "";
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-black/50 animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal - slides up from bottom */}
      <div className="fixed inset-0 z-101 flex items-center justify-center">
        <div
          className="relative w-[320px] max-w-[600px] min-h-[100px] bg-white rounded-md shadow-2xl overflow-hidden animate-slideUp"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-zinc-400 hover:text-zinc-600 transition-colors"
            aria-label="Close"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="pl-4 pr-4 pt-5 pb-3.5">
            <div className="text-xl font-bold text-[#03121a] mb-7 mr-10">{title}</div>
            <div className="text-sm text-[#03121a] font-medium leading-relaxed mb-2 whitespace-pre-wrap">
              {description}
            </div>

            {/* OK Button */}
            <button
              onClick={onClose}
              className="w-full py-2 bg-[#0194F3] text-white font-bold text-base rounded-lg hover:bg-[#0170bd] transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
