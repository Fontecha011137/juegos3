"use client";

import Link from "next/link";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900 p-4">
      <main className="flex w-full max-w-md flex-col items-center justify-center bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 gap-6">
        <h1 className="text-3xl font-bold text-black dark:text-white text-center">
          🎮 Bienvenido a la App de Juegos
        </h1>

        <p className="text-center text-zinc-700 dark:text-zinc-300">
          Selecciona un juego para comenzar:
        </p>

        <div className="flex flex-col w-full gap-4">
          <Link href="/juego1">
            <button className="w-full px-6 py-4 bg-green-600 text-white rounded-xl font-semibold shadow-md hover:bg-green-700 transition duration-200">
              🐍 Juego de la Culebrita
            </button>
          </Link>

          <Link href="/juego2">
            <button className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition duration-200">
              🧩 Sudoku
            </button>
          </Link>

          <Link href="/juego3">
            <button className="w-full px-6 py-4 bg-red-600 text-white rounded-xl font-semibold shadow-md hover:bg-red-700 transition duration-200">
              💣 Busca la Bomba
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
