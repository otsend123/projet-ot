"use client"; // Obligatoire pour utiliser l'interactivité (useState)
import { useState } from "react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
      <main className="min-h-screen bg-[#FDF8E1] relative">
        {/* HEADER */}
        <header className="flex justify-between items-center p-6 bg-white shadow-sm">
          <h1 className="text-2xl font-bold text-[#1F7A8C]">PROJET OT</h1>
          <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-[#1F7A8C] text-white rounded-lg hover:bg-[#165a68] transition-colors"
          >
            Mon Compte
          </button>
        </header>

        {/* CONTENU PRINCIPAL (Ta phrase d'accroche) */}
        <section className="flex flex-col items-center mt-20 text-center px-4">
          <h2 className="text-4xl font-extrabold text-[#2D3142] mb-8">
            Faites que vos élèves soient <br />
            <span className="text-[#E84855]">excités d'apprendre !</span>
          </h2>
        </section>

        {/* LE POPUP (Conditionnel) */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-2xl">
                {/* Bouton Fermer */}
                <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-black"
                >
                  ✕
                </button>

                <h3 className="text-2xl font-bold mb-6 text-center">Inscription</h3>

                <form className="space-y-4">
                  <input type="text" placeholder="Identifiant (Email)" className="w-full p-3 border rounded-lg" />
                  <input type="text" placeholder="Pseudo" className="w-full p-3 border rounded-lg" />
                  <input type="password" placeholder="Mot de passe" className="w-full p-3 border rounded-lg" />
                  <div className="flex flex-col gap-1">
                    <label className="text-sm text-gray-600">Date de naissance</label>
                    <input type="date" className="w-full p-3 border rounded-lg" />
                  </div>

                  {/* Zone Avatar simplifiée */}
                  <div className="py-2">
                    <p className="text-sm mb-2">Choisir un avatar :</p>
                    <div className="flex gap-4 justify-center">
                      <div className="w-12 h-12 bg-blue-200 rounded-full cursor-pointer border-2 border-blue-500"></div>
                      <div className="w-12 h-12 bg-green-200 rounded-full cursor-pointer"></div>
                      <div className="w-12 h-12 bg-yellow-200 rounded-full cursor-pointer"></div>
                    </div>
                  </div>

                  <button className="w-full bg-[#E84855] text-white py-3 rounded-lg font-bold mt-4 hover:scale-105 transition-transform">
                    S'inscrire
                  </button>
                </form>
              </div>
            </div>
        )}
      </main>
  );
}