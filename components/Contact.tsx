import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="text-yellow-600 font-bold uppercase tracking-[4px]">
            Contact Us
          </p>

          <h2 className="mt-4 text-5xl font-black text-slate-900">
            Let's Plan Your Next Journey
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-3xl mx-auto">
            Whether you need a Dubai visa, air ticket, Hajj & Umrah package,
            holiday package, or travel consultation, our team is ready to help.
          </p>
        </div>

        <div className="grid gap-8 mt-16 md:grid-cols-3">

          <div className="rounded-3xl border p-8 text-center shadow-sm hover:shadow-lg transition">
            <Phone className="mx-auto text-yellow-500" size={40}/>
            <h3 className="mt-4 text-xl font-black">
              Call Us
            </h3>

            <p className="mt-4">
              +92 335 7420059
            </p>

            <p>
              +92 332 8231988
            </p>
          </div>

          <div className="rounded-3xl border p-8 text-center shadow-sm hover:shadow-lg transition">
            <Mail className="mx-auto text-yellow-500" size={40}/>
            <h3 className="mt-4 text-xl font-black">
              Email
            </h3>

            <p className="mt-4">
              smartdubaitravels@gmail.com
            </p>
          </div>

          <div className="rounded-3xl border p-8 text-center shadow-sm hover:shadow-lg transition">
            <MapPin className="mx-auto text-yellow-500" size={40}/>
            <h3 className="mt-4 text-xl font-black">
              Office Address
            </h3>

            <p className="mt-4">
              Muhammad Khan Plaza
              <br />
              Shop No.13
              <br />
              Kapoorwali Airport Road
              <br />
              Sialkot, Pakistan
            </p>
          </div>

        </div>

        <div className="text-center mt-16">

          <a
            href="https://wa.me/923357420059"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-green-500 px-8 py-4 text-lg font-bold text-white hover:bg-green-600 transition"
          >
            <MessageCircle size={24}/>
            Chat on WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}