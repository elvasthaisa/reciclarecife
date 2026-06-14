'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { listMaterials } from "@/data/materials";
import { collectionPoints } from "@/data/points";
import { getSuggestions, type Suggestion } from "@/utils/suggestions";
import { resolveAutocompleteKey } from "@/utils/autocomplete";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();

  const materials = listMaterials().slice(0, 8);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/result?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const goToMaterial = (key: string) => {
    router.push(`/result?q=${encodeURIComponent(key)}`);
  };

  const handleChange = (value: string) => {
    setSearchQuery(value);
    const next = getSuggestions(value);
    setSuggestions(next);
    setShowSuggestions(next.length > 0);
    setActiveIndex(-1);
  };

  const selectSuggestion = (key: string) => {
    setShowSuggestions(false);
    goToMaterial(key);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;
    const action = resolveAutocompleteKey(e.key, activeIndex, suggestions.length);
    switch (action.type) {
      case "move":
        e.preventDefault();
        setActiveIndex(action.index);
        break;
      case "select":
        e.preventDefault();
        selectSuggestion(suggestions[action.index].key);
        break;
      case "close":
        setShowSuggestions(false);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F2F2] via-white to-[#E8F5E9]">
      {/* Header */}
      <header className="px-6 py-6 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#2ECC71] to-[#6FCF97] shadow-lg">
            <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1a1a1a]">ReciclaRecife</h1>
            <p className="text-xs text-[#4F4F4F]">Descarte Inteligente</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 md:px-8">
        {/* Hero Section */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#2ECC71]"></span>
            <span className="text-sm font-medium text-[#4F4F4F]">Sustentabilidade em ação</span>
          </div>

          <h2 className="mb-4 text-4xl font-bold leading-tight text-[#1a1a1a] md:text-5xl">
            Descubra como e onde{" "}
            <span className="bg-linear-to-r from-[#2ECC71] to-[#6FCF97] bg-clip-text text-transparent">
              descartar corretamente
            </span>
          </h2>

          <p className="mb-8 text-lg text-[#4F4F4F]">
            Encontre o local ideal para descartar seus resíduos e contribua para um futuro mais sustentável em Recife.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="group relative mx-auto max-w-xl">
              <div className="absolute -inset-1 rounded-3xl bg-linear-to-r from-[#2ECC71] to-[#56CCF2] opacity-30 blur transition duration-300 group-hover:opacity-50"></div>
              <div className="relative flex items-center overflow-hidden rounded-3xl bg-white shadow-xl">
                <div className="pointer-events-none absolute left-5 flex items-center">
                  <svg className="h-5 w-5 text-[#6FCF97]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="O que você quer descartar?"
                  value={searchQuery}
                  onChange={(e) => handleChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setShowSuggestions(suggestions.length > 0)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 120)}
                  role="combobox"
                  aria-expanded={showSuggestions}
                  aria-controls="search-suggestions"
                  aria-autocomplete="list"
                  className="w-full py-5 pl-14 pr-4 text-base text-[#1a1a1a] placeholder-[#9CA3AF] outline-none"
                />
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <ul
                  id="search-suggestions"
                  role="listbox"
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl bg-white text-left shadow-xl"
                >
                  {suggestions.map((suggestion, index) => (
                    <li key={suggestion.key} role="option" aria-selected={index === activeIndex}>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => selectSuggestion(suggestion.key)}
                        className={`flex w-full items-center gap-3 px-5 py-3 text-[#1a1a1a] transition-colors ${
                          index === activeIndex ? "bg-[#E8F5E9]" : "hover:bg-[#F2F2F2]"
                        }`}
                      >
                        <svg className="h-4 w-4 flex-shrink-0 text-[#6FCF97]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span>{suggestion.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="submit"
              className="group relative mt-4 inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#2ECC71] to-[#6FCF97] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <span className="relative z-10">Pesquisar</span>
              <svg className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <div className="absolute inset-0 -z-0 bg-linear-to-r from-[#27AE60] to-[#5CB85C] opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </button>
          </form>

          {/* Material Shortcuts */}
          <div className="mb-2">
            <p className="mb-3 text-sm font-medium text-[#4F4F4F]">Ou escolha um material:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {materials.map((material) => (
                <button
                  key={material.key}
                  onClick={() => goToMaterial(material.key)}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#4F4F4F] shadow-sm transition-all duration-300 hover:scale-105 hover:text-[#2ECC71] hover:shadow-md"
                >
                  {material.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          <a
            href="https://recifelimpa.recife.pe.gov.br/wp-content/uploads/2024/02/EcoRecifeBoasPraticas_CartilhaDigital.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2ECC71] to-[#6FCF97]">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-[#1a1a1a]">Descarte Correto</h3>
            <p className="text-[#4F4F4F]">Aprenda a separar e descartar cada tipo de resíduo adequadamente.</p>
          </a>

          <button
            onClick={() => router.push('/map')}
            className="group w-full rounded-3xl bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#56CCF2] to-[#3498DB]">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-[#1a1a1a]">Mapa de Pontos</h3>
            <p className="text-[#4F4F4F]">Veja {collectionPoints.length}+ pontos de coleta no mapa interativo de Recife.</p>
          </button>

          <button
            onClick={() => router.push('/resources')}
            className="group w-full rounded-3xl bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F39C12] to-[#E67E22]">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-[#1a1a1a]">Recursos e Locais</h3>
            <p className="text-[#4F4F4F]">Guias, mapas e locais de descarte em Recife.</p>
          </button>

          <button
            onClick={() => router.push('/quiz')}
            className="group w-full rounded-3xl bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9B59B6] to-[#8E44AD]">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-[#1a1a1a]">Quiz da Reciclagem</h3>
            <p className="text-[#4F4F4F]">Teste seus conhecimentos com 10 perguntas e ganhe pontos.</p>
          </button>
        </div>
      </main>
    </div>
  );
}
