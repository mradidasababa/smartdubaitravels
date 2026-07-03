import {
  Plane,
  Hotel,
  ShieldCheck,
  FileText,
  Briefcase,
  Building2,
  Car,
  Globe2,
  Map,
  Users,
  Landmark,
  HeartHandshake,
} from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Air Ticket Assistance",
    text: "Domestic and international flight ticket assistance at competitive prices.",
  },
  {
    icon: ShieldCheck,
    title: "Dubai Visit Visa",
    text: "Fast and reliable Dubai tourist visa assistance with complete guidance.",
  },
  {
    icon: FileText,
    title: "UAE Visa Services",
    text: "Tourist, family visit, and business visa support with document verification.",
  },
  {
    icon: Hotel,
    title: "Hotel Booking",
    text: "Affordable hotel reservations worldwide for business and leisure travel.",
  },
  {
    icon: Globe2,
    title: "Holiday Packages",
    text: "Customized holiday packages for families, couples, and groups.",
  },
  {
    icon: Car,
    title: "Airport Transfers",
    text: "Comfortable airport pickup and drop-off services.",
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    text: "Professional travel solutions for companies and business travelers.",
  },
  {
    icon: Building2,
    title: "Travel Insurance",
    text: "Reliable travel insurance options for safe and secure journeys.",
  },
  {
    icon: Landmark,
    title: "Hajj & Umrah",
    text: "Complete Hajj and Umrah travel arrangements with professional support.",
  },
  {
    icon: Users,
    title: "Group Tours",
    text: "Special packages for family trips, corporate tours, and group vacations.",
  },
  {
    icon: Map,
    title: "Tour Planning",
    text: "Personalized travel itineraries designed around your preferences.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Support",
    text: "Friendly WhatsApp support before, during, and after your journey.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#07192d] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[4px] text-yellow-400">
            Our Services
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Everything You Need For Your Journey
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-white/70">
            Smart Dubai Travels provides professional travel solutions including
            visa services, air ticket assistance, hotel reservations, Hajj &
            Umrah, holiday packages, and complete travel support.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-3 hover:border-yellow-400 hover:bg-white/10"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-[#07192d] shadow-lg">
                <service.icon size={32} />
              </div>

              <h3 className="text-xl font-black">
                {service.title}
              </h3>

              <p className="mt-3 leading-7 text-white/70">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}