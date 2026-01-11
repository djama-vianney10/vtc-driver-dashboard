// src/app/dashboard/layout.tsx

"use client";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useState, useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fermer la sidebar quand on change de route sur mobile
  useEffect(() => {
    const handleResize = () => {
      // Sur desktop (lg et plus), garder la sidebar ouverte
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        // Sur mobile, fermer par défaut
        setSidebarOpen(false);
      }
    };

    // Initialiser au chargement
    handleResize();

    // Écouter les changements de taille d'écran
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    // Sur mobile uniquement
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-black overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onMenuToggle={toggleSidebar} sidebarOpen={sidebarOpen} />
        
        {/* Page content avec scroll */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}