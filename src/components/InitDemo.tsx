// src/components/InitDemo.tsx

"use client";

import { useEffect } from "react";

export default function InitDemo() {
  useEffect(() => {
    // Initialiser les données de démonstration SEULEMENT une fois
    if (typeof window !== "undefined") {
      // Vérifier si InitDemo a déjà été exécuté
      const initDemoCompleted = localStorage.getItem("vtc_init_demo_completed");

      if (!initDemoCompleted) {
        console.log("[InitDemo] 🎬 Création des utilisateurs de démo");

        const demoUsers = [
          {
            id: "demo_user_1",
            firstName: "Ibrahima",
            lastName: "Sarr",
            email: "demo@vtc.com",
            phone: "+221 77 123 45 67",
            password: "demo1234",
            createdAt: new Date().toISOString(),
          },
          {
            id: "demo_user_2",
            firstName: "Moussa",
            lastName: "Diallo",
            email: "moussa@vtc.com",
            phone: "+221 76 234 56 78",
            password: "password123",
            createdAt: new Date().toISOString(),
          },
        ];

        localStorage.setItem("vtc_users", JSON.stringify(demoUsers));
        localStorage.setItem("vtc_init_demo_completed", "true");
        console.log("[InitDemo] ✅ Utilisateurs créés:", demoUsers.length);
        console.log("[InitDemo] 📧 Compte démo: demo@vtc.com / demo1234");
      } else {
        console.log(
          "[InitDemo] ℹ️ InitDemo déjà exécuté, pas de réinitialisation"
        );
      }
    }
  }, []);

  return null;
}
