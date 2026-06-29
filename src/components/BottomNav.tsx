"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Repeat, User, Newspaper } from "lucide-react";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/waste-exchange", label: "Setor", icon: Repeat },
  { href: "/berita", label: "Berita", icon: Newspaper },
  { href: "/profil", label: "Profil", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 glass-strong"
      style={{
        height: "var(--nav-height)",
        borderTop: "1px solid rgba(90, 153, 135, 0.12)",
      }}
    >
      <div className="max-w-lg mx-auto h-full flex items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 py-2 px-3 rounded-2xl transition-all duration-300 group relative"
              style={{
                color: isActive ? "var(--ocean-green)" : "#8a9e8a",
              }}
            >
              {isActive && (
                <span
                  className="absolute -top-1 w-8 h-1 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--ocean-green), var(--ocean-green-light))",
                  }}
                />
              )}
              <span
                className="p-1.5 rounded-xl transition-all duration-300"
                style={{
                  background: isActive
                    ? "rgba(90, 153, 135, 0.1)"
                    : "transparent",
                }}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className="transition-all duration-300"
                />
              </span>
              <span
                className="text-[10px] font-semibold tracking-wide transition-all duration-300"
                style={{
                  opacity: isActive ? 1 : 0.7,
                }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
