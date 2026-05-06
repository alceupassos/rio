"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      title={theme === "dark" ? "Modo claro" : "Modo escuro"}
      className={cn(
        "relative flex items-center gap-1.5 h-7 px-2.5 rounded-full border transition-all duration-200",
        "text-[10px] font-semibold tracking-wider uppercase",
        theme === "dark"
          ? "bg-white/[0.07] border-white/[0.12] text-white/60 hover:text-white/90 hover:bg-white/[0.10]"
          : "bg-black/[0.06] border-black/[0.10] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.09]",
        className
      )}
    >
      {theme === "dark" ? (
        <>
          <Sun className="w-3 h-3" />
          <span>Claro</span>
        </>
      ) : (
        <>
          <Moon className="w-3 h-3" />
          <span>Escuro</span>
        </>
      )}
    </button>
  );
}
