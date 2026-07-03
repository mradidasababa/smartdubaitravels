import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <p className="text-yellow-600 font-bold uppercase tracking-[4px]">
          Contact Us
        </p>

        <h2 className="mt-3 text-5xl font-black text-slate-900">
          We're Ready To Help
        </h2>

        <p className="mt-5 text-slate-600 text-lg">
          Contact Smart Dubai Travels for visas, air tickets, Hajj, Umrah,
          tours, and travel assistance.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="rounded-3xl border p-8">
            <Phone className="mx-auto text-yellow-600" size={36}/>
            <h3 className="mt-4 font-black text-xl">Phone</h3>
            <p className="mt-2">+92 3357420059</p>
          </div>

          <div className="rounded-3xl border p-8">
            <Mail className="mx-auto text-yellow-600" size={36}/>
            <h3 className="mt-4 font-black text-xl">Email</h3>
            <p className="mt-2">info@smartdubaitravels.com</p>
          </div>

          <div className="rounded-3xl border p-8">
            <MapPin className="mx-auto text-yellow-600" size={36}/>
            <h3 className="mt-4 font-black text-xl">Location</h3>
            <p className="mt-2">Pakistan</p>
          </div>

        </div>

        <a
          href="https://wa.me/923357420059"
          target="_blank"
          className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-full mt-12 font-bold hover:bg-green-600 transition"
        >
          <MessageCircle />
          Chat on WhatsApp
        </a>

      </div>
    </section>
  );
}