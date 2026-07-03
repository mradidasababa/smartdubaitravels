"use client";

import { motion } from "framer-motion";
import { MessageCircle, Plane, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#061426] px-5 pt-32 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#2563eb55,transparent_35%),radial-gradient(circle_at_bottom_left,#facc1550,transparent_30%)]" />

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute right-10 top-32 hidden text-yellow-400 lg:block"
      >
        <Plane size={90} />
      </motion.div>

      <div className="relative z-10 mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.p
  initial={{ opacity: 0, y: 35 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2 }}
  className="mt-6 max-w-2xl text-lg leading-8 text-white/75"
>
  Smart Dubai Travel & Tourism Pvt. Ltd. is a trusted travel agency in
  Sialkot, Pakistan, offering Dubai visit visas, UAE visa assistance,
  international air ticketing, holiday packages, Hajj & Umrah services,
  hotel reservations, travel insurance, and professional travel
  consultation. We are committed to providing reliable, affordable, and
  customer-focused travel solutions.
</motion.p>

          <motion.h1
  initial={{ opacity: 0, y: 35 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
  className="text-5xl font-black leading-tight md:text-7xl"
>
  Smart Dubai
  <span className="block text-yellow-400">
    Travel & Tourism Pvt. Ltd.
  </span>
</motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/75"
          >
            Your trusted travel partner for visas, tickets, tours, Hajj and
            Umrah services. We provide reliable guidance, fast WhatsApp support,
            and complete travel assistance.
          </motion.p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/923357420059"
              target="_blank"
              className="flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 text-sm font-black text-[#061426] shadow-xl shadow-yellow-500/30 transition hover:scale-105"
            >
              <MessageCircle size={20} />
              Contact on WhatsApp
            </a>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              View Services
            </a>
          </div>
          <p className="mt-6 text-white/70 text-base leading-7">
  📍 Muhammad Khan Plaza, Shop No. 13,<br />
  Kapoorwali Airport Road,<br />
  Sialkot, Pakistan
</p>

          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            {["Visa Support", "Hajj & Umrah", "Tours"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl"
              >
                <ShieldCheck className="mb-2 text-yellow-400" size={22} />
                <p className="text-sm font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-3xl" />
          <div className="relative rounded-[40px] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
            <Image
              src="/images/logo.png"
              alt="Smart Dubai Travels Logo"
              width={520}
              height={520}
              className="mx-auto rounded-[30px] object-contain"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}