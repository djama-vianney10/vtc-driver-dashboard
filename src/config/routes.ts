// src/config/routes.ts

/**
 * Configuration centralisée des routes de l'application
 */

export const ROUTES = {
  // Public routes
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  // Dashboard routes
  DASHBOARD: "/dashboard/overview",

  // Feature routes
  RIDES: {
    INDEX: "/dashboard/rides",
    DETAIL: (id: string) => `/dashboard/rides/${id}`,
    ACTIVE: "/dashboard/rides/active",
    HISTORY: "/dashboard/rides/history",
  },

  EARNINGS: {
    INDEX: "/dashboard/earnings",
    DETAIL: (id: string) => `/dashboard/earnings/${id}`,
    STATISTICS: "/dashboard/earnings/statistics",
    PAYMENTS: "/dashboard/earnings/payments",
  },

  NOTIFICATIONS: {
    INDEX: "/dashboard/notifications",
    SETTINGS: "/dashboard/notifications/settings",
  },

  CHAT: {
    INDEX: "/dashboard/chat",
    CONVERSATION: (id: string) => `/dashboard/chat/${id}`,
    SUPPORT: "/dashboard/chat/support",
  },

  AI: {
    INDEX: "/dashboard/ai-insights",
    PREDICTIONS: "/dashboard/ai-insights/predictions",
    RECOMMENDATIONS: "/dashboard/ai-insights/recommendations",
    CHAT: "/dashboard/ai-insights/chat",
  },

  PROFILE: {
    INDEX: "/dashboard/profile",
    EDIT: "/dashboard/profile/edit",
    VEHICLE: "/dashboard/profile/vehicle",
    DOCUMENTS: "/dashboard/profile/documents",
  },

  SETTINGS: {
    INDEX: "/dashboard/settings",
    ACCOUNT: "/dashboard/settings/account",
    NOTIFICATIONS: "/dashboard/settings/notifications",
    PRIVACY: "/dashboard/settings/privacy",
  },
} as const;

/**
 * Configuration de la navigation
 */
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  route: string;
  badge?: number;
  submenu?: NavItem[];
}

export const NAVIGATION: NavItem[] = [
  {
    id: "dashboard",
    label: "Tableau de bord",
    icon: "Home",
    route: ROUTES.DASHBOARD,
  },
  {
    id: "rides",
    label: "Courses",
    icon: "Car",
    route: ROUTES.RIDES.INDEX,
    submenu: [
      {
        id: "rides-active",
        label: "En cours",
        icon: "Activity",
        route: ROUTES.RIDES.ACTIVE,
      },
      {
        id: "rides-history",
        label: "Historique",
        icon: "History",
        route: ROUTES.RIDES.HISTORY,
      },
    ],
  },
  {
    id: "earnings",
    label: "Recettes",
    icon: "DollarSign",
    route: ROUTES.EARNINGS.INDEX,
    submenu: [
      {
        id: "earnings-stats",
        label: "Statistiques",
        icon: "TrendingUp",
        route: ROUTES.EARNINGS.STATISTICS,
      },
      {
        id: "earnings-payments",
        label: "Paiements",
        icon: "CreditCard",
        route: ROUTES.EARNINGS.PAYMENTS,
      },
    ],
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "Bell",
    route: ROUTES.NOTIFICATIONS.INDEX,
    badge: 3, // Exemple de badge
  },
  {
    id: "chat",
    label: "Messages",
    icon: "MessageSquare",
    route: ROUTES.CHAT.INDEX,
  },
  {
    id: "ai",
    label: "IA Insights",
    icon: "Brain",
    route: ROUTES.AI.INDEX,
    submenu: [
      {
        id: "ai-predictions",
        label: "Prévisions",
        icon: "TrendingUp",
        route: ROUTES.AI.PREDICTIONS,
      },
      {
        id: "ai-recommendations",
        label: "Recommandations",
        icon: "Target",
        route: ROUTES.AI.RECOMMENDATIONS,
      },
      {
        id: "ai-chat",
        label: "ChatBox IA",
        icon: "MessageCircle",
        route: ROUTES.AI.CHAT,
      },
    ],
  },
];

/**
 * Routes protégées nécessitant une authentification
 */
export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.RIDES.INDEX,
  ROUTES.EARNINGS.INDEX,
  ROUTES.NOTIFICATIONS.INDEX,
  ROUTES.CHAT.INDEX,
  ROUTES.AI.INDEX,
  ROUTES.PROFILE.INDEX,
  ROUTES.SETTINGS.INDEX,
];

/**
 * Routes publiques accessibles sans authentification
 */
export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.FORGOT_PASSWORD,
];

/**
 * Obtenir le breadcrumb pour une route
 */
export function getBreadcrumb(
  pathname: string
): { label: string; route: string }[] {
  const breadcrumb: { label: string; route: string }[] = [
    { label: "Accueil", route: ROUTES.HOME },
  ];

  if (pathname === ROUTES.DASHBOARD) {
    breadcrumb.push({ label: "Tableau de bord", route: ROUTES.DASHBOARD });
  } else if (pathname.startsWith("/dashboard/rides")) {
    breadcrumb.push({ label: "Tableau de bord", route: ROUTES.DASHBOARD });
    breadcrumb.push({ label: "Courses", route: ROUTES.RIDES.INDEX });
  } else if (pathname.startsWith("/dashboard/earnings")) {
    breadcrumb.push({ label: "Tableau de bord", route: ROUTES.DASHBOARD });
    breadcrumb.push({ label: "Recettes", route: ROUTES.EARNINGS.INDEX });
  }
  // ... autres routes

  return breadcrumb;
}

/**
 * Vérifier si une route est protégée
 */
export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

/**
 * Vérifier si une route est publique
 */
export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some((route) => pathname === route);
}
