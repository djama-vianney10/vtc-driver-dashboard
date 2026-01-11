"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600 dark:border-primary-800 dark:border-t-primary-400"></div>
      <p className="text-primary-600 dark:text-primary-400">Chargement...</p>
    </div>
  );
}
