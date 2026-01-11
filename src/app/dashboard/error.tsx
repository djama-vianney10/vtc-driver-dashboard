"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-red-50 to-red-100 dark:from-black dark:to-red-950 px-4">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="text-4xl font-bold text-red-700 dark:text-red-400">
          Erreur
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Une erreur s'est produite
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {error.message || "Veuillez réessayer plus tard"}
        </p>
        <button
          onClick={() => reset()}
          className="mt-6 rounded-lg bg-red-600 px-6 py-2 font-medium text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 transition-colors"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
