const brands = [
  { name: "Expedia", code: "EX" },
  { name: "Booking.com", code: "BK" },
  { name: "Airbnb", code: "AB" },
  { name: "TripAdvisor", code: "TA" },
  { name: "Traveloka", code: "TV" },
];

export default function Brands() {
  return (
    <section id="brands" className="j-section">
      <div className="j-container py-4">
        <div className="overflow-hidden">
          <div className="j-brand-track">
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex items-center gap-3 rounded-2xl bg-white/80 px-6 py-3 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold tracking-[0.12em] text-white shadow-md">
                  {brand.code}
                </div>
                <span className="text-sm font-medium text-slate-500 whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
