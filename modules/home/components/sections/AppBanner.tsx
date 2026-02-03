export function AppBanner() {
  return (
    <section className="rounded-2xl bg-[#0194F3]/5 p-6 space-y-2">
      <h2 className="text-lg font-bold">Have your dream trip at your fingertips. Get the app.</h2>
      <p className="text-sm text-zinc-700">
        Static placeholder: next step add store badges, QR, and screenshot carousel.
      </p>
      <div className="flex gap-2">
        <button className="h-10 rounded-xl bg-zinc-900 px-4 text-white text-sm font-semibold">
          App Store
        </button>
        <button className="h-10 rounded-xl bg-zinc-900 px-4 text-white text-sm font-semibold">
          Google Play
        </button>
      </div>
    </section>
  );
}
