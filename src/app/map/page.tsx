'use client';

import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { collectionPoints } from "@/data/points";
import MapLoading from "./MapLoading";

// Leaflet depende do DOM; carrega o mapa apenas no client side (sem SSR).
const RecycleMap = dynamic(() => import("./RecycleMap"), {
  ssr: false,
  loading: MapLoading,
});

export default function MapPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F2F2] via-white to-[#E8F5E9]">
      {/* Header */}
      <header className="px-6 py-6 md:px-8">
        <div className="flex items-center justify-between">
          <button onClick={() => router.push('/')} className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2ECC71] to-[#6FCF97] shadow-lg">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div className="text-left">
              <h1 className="text-xl font-bold text-[#1a1a1a]">ReciclaRecife</h1>
              <p className="text-xs text-[#4F4F4F]">Descarte Inteligente</p>
            </div>
          </button>

          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm transition-all hover:shadow-md"
          >
            <svg className="h-5 w-5 text-[#4F4F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium text-[#4F4F4F]">Voltar</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 text-center">
            <h2 className="mb-2 text-3xl font-bold text-[#1a1a1a] md:text-4xl">
              Mapa de Pontos de Coleta
            </h2>
            <p className="text-[#4F4F4F]">
              {collectionPoints.length} pontos de coleta, ecopontos e cooperativas em Recife.
            </p>
          </div>

          <div className="h-[70vh] overflow-hidden rounded-3xl shadow-xl">
            <RecycleMap points={collectionPoints} />
          </div>

          <p className="mt-4 text-center text-xs text-[#4F4F4F]">
            Fonte: Portal de Dados Abertos da Prefeitura do Recife (EMLURB).
          </p>
        </div>
      </main>
    </div>
  );
}
