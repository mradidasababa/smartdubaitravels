import { BadgeCheck, FileCheck2, Globe2, PlaneTakeoff } from "lucide-react";

const visas = [
  "Dubai Visit Visa",
  "UAE Tourist Visa",
  "Family Visit Visa",
  "Pakistan Visa Support",
  "Document Checking",
  "Visa Consultation",
  "Travel Requirement Guidance",
  "Application Support",
];

export default function Visa() {
  return (
    <section id="visa" className="bg-white px-6 py-24 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-[4px] text-yellow-600">
              Visa Services
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Fast & Reliable Visa Assistance
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We assist customers with Dubai visit visa, UAE tourist visa,
              family visit visa, Pakistan visa support, document checking, and
              complete visa consultation.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {visas.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <BadgeCheck className="mb-4 text-yellow-600" size={30} />
                <h3 className="font-black">{item}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: FileCheck2, title: "Document Review" },
            { icon: Globe2, title: "Travel Guidance" },
            { icon: PlaneTakeoff, title: "Visa Support" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-[#07192d] p-8 text-white"
            >
              <item.icon className="mb-4 text-yellow-400" size={36} />
              <h3 className="text-xl font-black">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}