"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Visa Services", href: "#visa" },
  { name: "Hajj & Umrah", href: "#hajj" },
  { name: "Tours", href: "#tours" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#061426]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Smart Dubai Travels"
            width={58}
            height={58}
            className="rounded-xl object-contain"
            priority
          />
          <div>
            <h1 className="text-lg font-black tracking-wide text-white">
              Smart Dubai Travels
            </h1>
            <p className="text-xs font-medium text-yellow-400">
              Travel & Tourism
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-white/80 transition hover:text-yellow-400"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+923357420059"
            className="flex items-center gap-2 rounded-full border border-yellow-400/40 px-4 py-2 text-sm font-bold text-white"
          >
            <Phone size={16} />
            +92 3357420059
          </a>

          <a
            href="https://wa.me/923357420059"
            target="_blank"
            className="flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-2 text-sm font-black text-[#061426] shadow-lg shadow-yellow-500/30 transition hover:scale-105"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-white/10 p-2 text-white lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#061426] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-white/80"
              >
                {item.name}
              </a>
            ))}

            <a
              href="https://wa.me/923357420059"
              target="_blank"
              className="mt-2 rounded-full bg-yellow-400 px-5 py-3 text-center text-sm font-black text-[#061426]"
            >
              Contact on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}