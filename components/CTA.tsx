import { MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-yellow-400 to-yellow-500 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-black text-[#07192d]">
          Ready For Your Next Journey?
        </h2>

        <p className="mt-6 text-xl text-[#07192d]/80">
          Contact Smart Dubai Travels today for visas, air tickets,
          tours, Hajj & Umrah, and travel consultation.
        </p>

        <a
          href="https://wa.me/923357420059"
          target="_blank"
          className="inline-flex mt-10 items-center gap-3 rounded-full bg-[#07192d] px-10 py-5 text-white font-black hover:scale-105 transition"
        >
          <MessageCircle />
          Chat on WhatsApp
        </a>

      </div>
    </section>
  );
}