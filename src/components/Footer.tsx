import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Globe, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
                <Image
                  src="/logo.jpg"
                  alt="EcoShrimp Logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="font-bold text-xl text-foreground">
                EcoShrimp
              </span>
            </Link>
            <p className="text-sm text-foreground/60 leading-relaxed mb-6">
              Solusi pengelolaan & pemanfaatan limbah udang menuju ekonomi sirkular yang berkelanjutan. Pilot project di Banda Aceh.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-foreground/60 hover:text-ocean hover:bg-ocean/10 transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-foreground/60 hover:text-ocean hover:bg-ocean/10 transition-colors">
                <Mail size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-foreground/60 hover:text-ocean hover:bg-ocean/10 transition-colors">
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Produk</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/marketplace" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Marketplace Limbah
                </Link>
              </li>
              <li>
                <Link href="/waste-exchange" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Setor Limbah Udang
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Panduan Olahan
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Pakan Ternak Organik
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-ocean transition-colors">
                  Kebijakan Cookie
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-foreground/60">
                <MapPin size={18} className="shrink-0 text-ocean mt-0.5" />
                <span>Banda Aceh, Aceh, Indonesia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground/60">
                <Phone size={18} className="shrink-0 text-ocean" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground/60">
                <Mail size={18} className="shrink-0 text-ocean" />
                <span>support@ecoshrimp.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/50 text-center md:text-left">
            © 2026 EcoShrimp. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-foreground/50">
            <Link href="#" className="hover:text-ocean">Kebijakan Data</Link>
            <span>•</span>
            <Link href="#" className="hover:text-ocean">Keamanan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
