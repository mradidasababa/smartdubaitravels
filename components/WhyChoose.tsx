import {
  ShieldCheck,
  Clock3,
  Users,
  BadgeDollarSign,
  MessageCircle,
  Star,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted Travel Partner",
    text: "Reliable travel solutions with professional customer service.",
  },
  {
    icon: Clock3,
    title: "Fast Response",
    text: "Quick replies through WhatsApp and phone support.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    text: "Professional consultants with years of travel industry experience.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Packages",
    text: "Competitive prices without compromising service quality.",
  },
  {
    icon: MessageCircle,
    title: "24/7 WhatsApp Support",
    text: "Always available to assist before and after your journey.",
  },
  {
    icon: Star,
    title: "Customer Satisfaction",
    text: "We focus on making every travel experience smooth and memorable.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#07192d] py-24 px-6 text-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <p className="uppercase tracking-[4px] text-yellow-400 font-bold">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Why Thousands Trust Smart Dubai Travels
          </h2>
        </div>

        <div className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-3">

          {reasons.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl hover:border-yellow-400 transition"
            >
              <item.icon
                className="text-yellow-400 mb-5"
                size={38}
              />

              <h3 className="text-2xl font-black">
                {item.title}
              </h3>

              <p className="mt-4 text-white/70 leading-7">
                {item.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}