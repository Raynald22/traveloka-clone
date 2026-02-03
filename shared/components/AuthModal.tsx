"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState, useEffect } from "react";
import loginIllustration from "@/assets/images/login.svg";
import { Icon } from "./Icon";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const t = useTranslations();
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState("");

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[100] bg-black/50 animate-fadeIn" />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className={`relative w-[415px] bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 animate-scaleIn ${
            showEmailForm ? "h-[552px]" : "h-[500px]"
          }`}
          onClick={(e) => e.stopPropagation()}
        >

          {/* Header with background pattern and illustration */}
          <div className="relative h-[90px]">
            {/* Background image */}
            <div className="absolute inset-0 w-auto">
              <Image
                src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/1/1b565658013540c18aeedebbba29af50.png"
                alt=""
                fill
                priority
              />
            </div>

            {/* Content */}
            <div className="relative h-full px-6 pt-6 pb-4 flex items-start justify-between">
              <div>
                <h2 className="text-[20px] font-semibold text-zinc-900 leading-6">
                  We`ve got a deal you can`t<br />resist!
                </h2>
              </div>
              {/* Illustration */}
              <div className="relative w-[90px] h-[90px] -mt-1 -mr-2 flex-shrink-0">
                <Image
                  src={loginIllustration}
                  alt="Login"
                  width={85}
                  height={85}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pt-6 pb-6 justify-items-center text-center">
            {!showEmailForm ? (
              <>
                {/* Google login - Recently used */}
                <div className="relative mb-3">
                  <button className="w-[310px] h-[40px] relative flex items-center px-4 bg-white shadow-sm border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all font-semibold text-sm text-zinc-900 mb-1">
                    {/* Icon positioned on left */}
                    <svg className="w-5 h-5 absolute left-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    {/* Text centered */}
                    <span className="flex-1 text-center">Google</span>
                  </button>

                  {/* Recently used badge with speech bubble tail */}
                  <div className="absolute -top-1 -right-2">
                    <div className="relative bg-[#FF4581] text-white text-[10px] font-semibold leading-3 px-2.5 py-1 rounded-md shadow-sm">
                      Recently used
                      {/* Speech bubble tail */}
                      <div className="absolute -top-10 bottom-0 right-0 translate-y-full">
                        <div className="relative w-3 h-3 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#8B1842]"></div>
                      </div>
                    </div>  
                  </div>
                </div>

                {/* Apple and Facebook in one row */}
                <div className="flex gap-3 mb-4">
                  {/* Apple login */}
                  <button className="w-[150px] h-[40px] flex items-center justify-center gap-2.5 px-3 bg-white shadow-sm border border-zinc-200 rounded-2xl hover:bg-zinc-50 transition-all font-semibold text-sm text-zinc-900">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Apple
                  </button>

                  {/* Facebook login */}
                  <button className="w-[150px] h-[40px] flex items-center justify-center gap-2.5 px-3 bg-white shadow-sm border border-zinc-200 rounded-2xl hover:bg-zinc-50 transition-all font-semibold text-sm text-zinc-900">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                </div>

                {/* Other options */}
                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowEmailForm(true)}
                    className="text-[#0194F3] hover:text-[#0066cc] font-bold text-sm leading-4"
                  >
                    Other options
                  </button>
                </div>

                {/* Info text */}
                <div className="text-center text-xs leading-4 text-zinc-600 font-semibold px-3 mb-16">
                  Lower price and rewards are waiting. Unlock them by logging in!
                </div>
              </>
            ) : (
              <>
                {/* Email/Mobile Form */}
                <div className="space-y-3 mb-6">
                  {/* Form Label */}
                  <div className="text-left pl-8 -mb-0">
                    <label className="text-xs font-semibold leading-4 text-zinc-900">
                      Email/Mobile Number
                    </label>
                  </div>

                  {/* Input Field */}
                  <input
                    type="text"
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="Example: +62812345678 or yourname@em"
                    className="w-[310px] h-[43px] px-4 py-3.5 border-2 border-zinc-200 rounded-xl text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[3px] focus:border-[#8be200] focus:ring-0 transition-colors mb-5"
                  />

                  {/* Continue Button */}
                  <button
                    disabled={!emailOrPhone}
                    className="w-[310px] py-3.5 bg-zinc-100 text-zinc-400 font-bold text-base rounded-full disabled:cursor-not-allowed enabled:bg-[#0194F3] enabled:text-white enabled:hover:bg-[#0066cc] transition-colors"
                  >
                    Continue
                  </button>

                  {/* Back Link */}
                  <div className="text-center pt-2 mb-10">
                    <button
                      onClick={() => setShowEmailForm(false)}
                      className="text-[#0194F3] hover:text-[#0066cc] font-bold text-base inline-flex items-center gap-1"
                    >
                      <Icon name="arrowLeft" className="w-4 h-4 text-xs" />
                      Back
                    </button>
                  </div>
                </div>

                {/* Info text */}
                <div className="text-center text-xs leading-4 text-zinc-600 font-semibold px-3 mb-14">
                  Lower price and rewards are waiting. Unlock them by logging in!
                </div>
              </>
            )}

            {/* Common elements - Terms & Browse as guest */}
            <div className="text-center text-[12px] text-zinc-500 px-4 leading-4 font-semibold mb-8">
              By continuing, you agree to these{" "}
              <a href="/terms" className="text-[#0194F3] hover:underline font-semibold">
                Terms & Conditions
              </a>{" "}
              and acknowledge that you have been informed about our{" "}
              <a href="/privacy" className="text-[#0194F3] hover:underline font-semibold">
                Privacy Notice
              </a>
              .
            </div>

            {/* Browse as guest */}
            <div className="text-center">
              <button
                onClick={onClose}
                className="text-[#0194F3] hover:text-[#0066cc] font-bold text-sm leading-4"
              >
                Browse as a guest
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
