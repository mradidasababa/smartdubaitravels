import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#05111f] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
        <div>
          <h2 className="text-3xl font-black text-yellow-400">
            Smart Dubai Travel & Tourism Pvt. Ltd.
          </h2>

          <p className="mt-5 leading-7 text-white/70">
            Trusted travel agency in Sialkot, Pakistan for Dubai visas, UAE visa
            assistance, air tickets, Hajj, Umrah, tours, hotels, and travel
            consultation.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-black">Quick Links</h3>

          <ul className="mt-5 space-y-3 text-white/70">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#visa">Visa Services</a></li>
            <li><a href="#hajj">Hajj & Umrah</a></li>
            <li><a href="#tours">Tours</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-black">Contact</h3>

          <div className="mt-5 space-y-4 text-white/70">
            <p className="flex gap-3">
              <Phone className="text-yellow-400" />
              <span>
                +92 335 7420059
                <br />
                +92 332 8231988
              </span>
            </p>

            <p className="flex gap-3">
              <Mail className="text-yellow-400" />
              smartdubaitravels@gmail.com
            </p>

            <p className="flex gap-3">
              <MapPin className="text-yellow-400" />
              <span>
                Muhammad Khan Plaza
                <br />
                Shop No. 13
                <br />
                Kapoorwali Airport Road
                <br />
                Sialkot, Pakistan
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-8 text-center text-white/60">
        © 2026 Smart Dubai Travel & Tourism Pvt. Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}