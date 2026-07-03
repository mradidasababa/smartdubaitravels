import { Globe2, ShieldCheck, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-white px-5 py-24 text-slate-900">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-widest text-yellow-600">
            About Smart Dubai Travels
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Professional Travel, Visa, Hajj & Umrah Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
  Smart Dubai Travel & Tourism Pvt. Ltd. is a professional travel agency
  located in Sialkot, Pakistan. We provide reliable travel services including
  Dubai visit visas, UAE visa assistance, air ticket support, hotel
  reservations, holiday packages, travel insurance, Hajj & Umrah assistance,
  and complete travel consultation.
</p>

          <p className="mt-4 text-lg leading-8 text-slate-600">
  Our office is located at Muhammad Khan Plaza, Shop No. 13, Kapoorwali Airport
  Road, Sialkot. Customers can contact us easily through WhatsApp for fast
  support, clear guidance, and trusted travel solutions.
</p>
        </div>

        <div className="grid gap-5">
          {[
            {
              icon: Globe2,
              title: "Worldwide Travel Support",
              text: "Travel guidance, tickets, tours, hotels, and complete customer support.",
            },
            {
              icon: ShieldCheck,
              title: "Visa Assistance",
              text: "Dubai visit visa, UAE visa guidance, family visit visa, and document checking.",
            },
            {
              icon: Users,
              title: "Family & Group Services",
              text: "Reliable support for families, groups, corporate clients, Hajj, and Umrah travelers.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <item.icon className="mb-4 text-yellow-600" size={34} />
              <h3 className="text-xl font-black">{item.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}