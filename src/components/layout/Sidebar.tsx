"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Bus, CloudSun, Shield, Map,
  Waves, AlertTriangle, Newspaper, Activity, CalendarDays,
} from "lucide-react";

const navItems = [
  { href: "/",            label: "Overview",        icon: LayoutDashboard },
  { href: "/clima",       label: "Weather",         icon: CloudSun },
  { href: "/mapa",        label: "Map",             icon: Map },
  { href: "/transporte",  label: "Transport",       icon: Bus },
  { href: "/noticias",    label: "News & Events",   icon: Newspaper },
  { href: "/seguranca",   label: "Security",        icon: Shield },
  { href: "/monitoramento", label: "Intelligence",  icon: Activity },
  { href: "/eventos",     label: "Events",          icon: CalendarDays },
  { href: "/praias",      label: "Beaches",         icon: Waves },
  { href: "/emergencia",  label: "Emergency",       icon: AlertTriangle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 flex flex-col"
      style={{
        width: "200px",
        background: "var(--sidebar-dark-bg)",
        borderRight: "1px solid var(--sidebar-dark-border)",
      }}
    >
      {/* City header — matches model "London / 51.51 N, 0.12 W" */}
      <div
        className="px-5 pt-5 pb-4"
        style={{ borderBottom: "1px solid var(--sidebar-dark-border)" }}
      >
        <h1
          className="text-2xl font-bold leading-tight"
          style={{
            fontFamily: "var(--font-heading-display)",
            color: "var(--sidebar-dark-text)",
          }}
        >
          Rio de<br />Janeiro
        </h1>
        <p
          className="text-[10px] mt-1 font-medium tracking-wider"
          style={{
            fontFamily: "var(--font-mono-data)",
            color: "var(--sidebar-dark-muted)",
          }}
        >
          22.91 S, 43.17 W
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 no-scrollbar">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-all duration-150 relative"
              style={
                active
                  ? {
                      background: "rgba(255,255,255,0.15)",
                      color: "var(--sidebar-dark-text)",
                      borderLeft: "3px solid #FFFFFF",
                      paddingLeft: "17px",
                    }
                  : {
                      color: "var(--sidebar-dark-muted)",
                      borderLeft: "3px solid transparent",
                      paddingLeft: "17px",
                    }
              }
              onMouseEnter={(e) => {
                if (!active) e.currentTarget.style.background = "var(--sidebar-dark-hover)";
              }}
              onMouseLeave={(e) => {
                if (!active) e.currentTarget.style.background = "transparent";
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-5 py-3 text-[10px]"
        style={{
          borderTop: "1px solid var(--sidebar-dark-border)",
          color: "var(--sidebar-dark-muted)",
          fontFamily: "var(--font-mono-data)",
        }}
      >
        COR · SMAC · ISP · 2026
      </div>
    </aside>
  );
}
