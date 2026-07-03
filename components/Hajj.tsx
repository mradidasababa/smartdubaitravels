import {
  Landmark,
  Hotel,
  Bus,
  Users,
  FileCheck,
  MapPinned,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Landmark,
    title: "Hajj Package Assistance",
    text: "Professional guidance for Hajj packages and complete travel planning.",
  },
  {
    icon: Landmark,
    title: "Umrah Visa Support",
    text: "Fast and reliable Umrah visa assistance with complete documentation.",
  },
  {
    icon: Hotel,
    title: "Hotel Arrangements",
    text: "Comfortable accommodation in Makkah and Madinah near the holy sites.",
  },
  {
    icon: Bus,
    title: "Transport Services",
    text: "Reliable airport, city, and intercity transportation throughout your journey.",
  },
  {
    icon: Users,
    title: "Group & Family Travel",
    text: "Special arrangements for families, groups, and corporate religious travel.",
  },
  {
    icon: MapPinned,
    title: "Ziyarat Tours",
    text: "Organized visits to important Islamic historical places.",
  },
  {
    icon: FileCheck,
    title: "Document Assistance",
    text: "Complete guidance for passports, visas, and required travel documents.",
  },
  {
    icon: HeartHandshake,
    title: "24/7 Support",
    text: "Dedicated customer support before, during, and after your pilgrimage.",
  },
];

export default function Hajj() {
  return (
    <section
      id="hajj"
      className="bg-gradient-to-b from-[#07192d] to-[#0b2747] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="font-bold uppercase tracking-[4px] text-yellow-400">
            Hajj & Umrah
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Sacred Journey With Complete Peace Of Mind
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            Smart Dubai Travels offers complete Hajj and Umrah travel
            assistance, visa support, accommodation, transportation,
            documentation guidance, and personalized customer service for
            individuals, families, and groups.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:border-yellow-400 hover:bg-white/10"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-[#07192d]">
                <service.icon size={32} />
              </div>

              <h3 className="text-xl font-black">
                {service.title}
              </h3>

              <p className="mt-3 text-white/70 leading-7">
                {service.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-[40px] border border-yellow-400/20 bg-white/5 p-10 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-2">

            <div>
              <h3 className="text-3xl font-black">
                Why Choose Our Hajj & Umrah Services?
              </h3>

              <p className="mt-5 text-white/70 leading-8">
                We understand that Hajj and Umrah are once-in-a-lifetime
                spiritual journeys. Our experienced team ensures every detail is
                managed professionally so you can focus on your عبادات with
                peace of mind.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                "Experienced travel consultants",
                "Reliable visa assistance",
                "Quality hotel arrangements",
                "Comfortable transport",
                "Affordable packages",
                "Dedicated WhatsApp support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-white/5 p-4"
                >
                  <CheckCircle2 className="text-yellow-400" size={22} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}