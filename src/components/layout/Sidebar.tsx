"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Car,
  Coins,       // Remplacé DollarSign par Coins
  Bell,
  MessageSquare,
  Brain,
  Settings,
  X,
} from "lucide-react";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: Home, label: "Tableau de bord", href: ROUTES.DASHBOARD },
  { icon: Car, label: "Courses", href: ROUTES.RIDES.INDEX },
  { icon: Coins, label: "Recettes", href: ROUTES.EARNINGS.INDEX }, // Icône mise à jour
  { icon: Bell, label: "Notifications", href: ROUTES.NOTIFICATIONS.INDEX },
  { icon: MessageSquare, label: "Messages", href: ROUTES.CHAT.INDEX },
  { icon: Brain, label: "IA Insights", href: ROUTES.AI.INDEX },
  { icon: Settings, label: "Paramètres", href: ROUTES.SETTINGS.INDEX },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay mobile (glass assombri) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          `
          fixed lg:static inset-y-0 left-0 z-50 w-64
          border-r border-white/20 dark:border-white/10
          bg-white/70 dark:bg-gray-950/70
          backdrop-blur-2xl backdrop-saturate-150
          shadow-xl
          transition-transform duration-300 ease-in-out
          `,
          !isOpen && "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Header Sidebar */}
        <div className="flex items-center justify-between p-6">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            Chauffeur Daniel
          </h1>

          {/* Close button (mobile only) */}
          <button
            onClick={onClose}
            className="
              lg:hidden rounded-lg p-2
              text-gray-600 dark:text-gray-300
              hover:bg-white/60 dark:hover:bg-white/10
              transition
            "
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 px-4 pb-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                onClick={onClose}
                className={cn(
                  `
                  flex items-center gap-3 rounded-lg px-4 py-2.5
                  text-sm font-medium transition-all
                  `,
                  isActive
                    ? `
                      bg-blue-500/15 text-blue-700
                      dark:bg-blue-500/20 dark:text-blue-300
                      `
                    : `
                      text-gray-700 hover:bg-white/50
                      dark:text-gray-300 dark:hover:bg-white/10
                      `
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
