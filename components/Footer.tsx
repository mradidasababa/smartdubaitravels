import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#05111f] text-white py-16 px-6"
    >
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-3">

        <div>
          <h2 className="text-3xl font-black text-yellow-400">
            Smart Dubai Travels
          </h2>

          <p className="mt-5 text-white/70 leading-7">
            Professional travel agency providing visa services,
            Hajj & Umrah assistance, tours,
            holiday packages, and worldwide travel support.
          </p>
        </div>

        <div>
          <h3 className="font-black text-xl">
            Quick Links
          </h3>

          <ul className="mt-5 space-y-3 text-white/70">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Visa Services</li>
            <li>Hajj & Umrah</li>
            <li>Tours</li>
          </ul>
        </div>

        <div>
          <h3 className="font-black text-xl">
            Contact
          </h3>

          <div className="mt-5 space-y-4">

            <p className="flex gap-3">
              <Phone className="text-yellow-400" />
              +92 3357420059
            </p>

            <p className="flex gap-3">
              <Mail className="text-yellow-400" />
              info@smartdubaitravels.com
            </p>

            <p className="flex gap-3">
              <MapPin className="text-yellow-400" />
              Pakistan
            </p>

          </div>
        </div>

      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/60">
        © 2026 Smart Dubai Travels. All Rights Reserved.
      </div>
    </footer>
  );
}