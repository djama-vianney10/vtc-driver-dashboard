"use client";

import { Menu, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  onMenuToggle: () => void;
  sidebarOpen: boolean;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    // Prototype : simple redirection
    router.push("/");
  };

  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-white/20 dark:border-white/10
        bg-white/70 dark:bg-gray-950/70
        backdrop-blur-xl backdrop-saturate-150
        shadow-sm
      "
    >
      <div className="flex h-16 items-center px-6">
        
        {/* Menu toggle (mobile uniquement) */}
        <button
          onClick={onMenuToggle}
          className="
            inline-flex lg:hidden items-center justify-center
            rounded-md p-2
            text-gray-600 dark:text-gray-300
            hover:bg-white/60 dark:hover:bg-white/10
            transition
          "
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Actions à droite */}
        <div className="ml-auto flex items-center gap-4">
          <ThemeToggle />

          {/* Bouton déconnexion */}
          <button
            onClick={handleLogout}
            title="Déconnexion"
            className="
              inline-flex items-center justify-center
              rounded-md p-2
              text-gray-600 dark:text-gray-300
              hover:bg-red-500/10 hover:text-red-600
              dark:hover:bg-red-500/20 dark:hover:text-red-400
              transition
            "
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
