import { Building2, Heart, Users, Briefcase, MapPinned, Sparkles } from "lucide-react";

const tours = [
  "Dubai Tour Packages",
  "Pakistan Tour Packages",
  "Family Holiday Packages",
  "Honeymoon Packages",
  "Group Tours",
  "Custom Travel Plans",
  "Hotel + Tour Packages",
  "Seasonal Holiday Offers",
];

export default function Tours() {
  return (
    <section id="tours" className="bg-white px-6 py-24 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[4px] text-yellow-600">Tours</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Beautiful Travel Packages
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore Dubai, Pakistan, family holidays, honeymoon trips, group tours,
            and custom travel plans with Smart Dubai Travels.
          </p>
        </div>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((item, index) => {
            const icons = [Building2, MapPinned, Users, Heart, Users, Sparkles, Briefcase, Sparkles];
            const Icon = icons[index];

            return (
              <div
                key={item}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm transition hover:-translate-y-3 hover:border-yellow-500 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#07192d] text-yellow-400">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-black">{item}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Professional package support with clear guidance and fast WhatsApp assistance.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}