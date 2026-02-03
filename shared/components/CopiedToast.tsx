"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/shared/utils/cn";

export interface ToastProps {
  show: boolean;
  message: string;
  duration?: number;
  onClose: () => void;
  className?: string;
}

export function Toast({
  show,
  message,
  duration = 4000,
  onClose,
  className,
}: ToastProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (show && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={cn(
        "fixed bottom-0 left-2 right-2 z-50 flex h-[78px] justify-between rounded-md bg-[#05A569] px-3 text-white transition-transform duration-300",
        show ? "translate-y-0" : "translate-y-full",
        className
      )}
    >
      <div className="mt-3 text-sm font-medium">{message}</div>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 text-sm font-semibold hover:underline"
      >
        Close
      </button>
    </div>,
    document.body
  );
}

// Hook for easier toast management
export function useToast(duration = 4000) {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    setIsVisible(true);
  }, []);

  const hideToast = useCallback(() => {
    setIsVisible(false);
  }, []);

  return {
    isVisible,
    message,
    showToast,
    hideToast,
    duration,
  };
}
