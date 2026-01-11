"use client";

import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-black">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto max-w-7xl p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
