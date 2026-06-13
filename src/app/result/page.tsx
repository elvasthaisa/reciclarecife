'use client';

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { findMaterial, getMaterialColor } from "@/data/materials";

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';

  const material = findMaterial(query);
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${query} reciclagem como descartar`)}`;
  // const googleImagesUrl = `https://www.google.com/search?q=${encodeURIComponent(`${query} reciclagem`)}&tbm=isch`;

  if (!query) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1a1a1a]">Nenhuma pesquisa realizada</h2>
          <button
            onClick={() => router.push('/')}
            className="mt-4 rounded-full bg-gradient-to-r from-[#2ECC71] to-[#6FCF97] px-6 py-3 font-semibold text-white"
          >
            Voltar para pesquisa
          </button>
        </div>
      </div>
    );
  }

  const colors = material ? getMaterialColor(material.color) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F2F2] via-white to-[#E8F5E9]">
      {/* Header */}
      <header className="px-6 py-6 md:px-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2ECC71] to-[#6FCF97] shadow-lg">
              <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1a1a1a]">ReciclaRecife</h1>
              <p className="text-xs text-[#4F4F4F]">Descarte Inteligente</p>
            </div>
          </button>

          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm transition-all hover:shadow-md"
          >
            <svg className="h-5 w-5 text-[#4F4F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-sm font-medium text-[#4F4F4F]">Nova pesquisa</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 md:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Search Query Display */}
          <div className="mb-6">
            <p className="text-sm text-[#4F4F4F]">Resultados para:</p>
            <h2 className="text-3xl font-bold text-[#1a1a1a] capitalize">{query}</h2>
          </div>

          {material ? (
            <>
              {/* Material Info Card */}
              <div className={`mb-8 rounded-3xl ${colors?.bg} p-8 shadow-lg`}>
                <div className="mb-4 flex items-start gap-4">
                  <div className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl ${colors?.icon} shadow-lg`}>
                    {material.recyclable ? (
                      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`mb-2 text-2xl font-bold ${colors?.text}`}>{material.name}</h3>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                      <span className={`h-2 w-2 rounded-full ${material.recyclable ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      <span className="text-sm font-semibold text-[#4F4F4F]">
                        {material.recyclable ? 'Reciclável' : 'Não reciclável (compostável)'}
                      </span>
                    </div>
                    <p className="text-[#4F4F4F]">{material.description}</p>
                  </div>
                </div>

                {/* Instruções */}
                <div className="mt-6">
                  <h4 className={`mb-3 font-semibold ${colors?.text}`}>Como descartar:</h4>
                  <ul className="space-y-2">
                    {material.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <svg className={`mt-1 h-5 w-5 flex-shrink-0 ${colors?.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-[#4F4F4F]">{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exemplos */}
                <div className="mt-6">
                  <h4 className={`mb-3 font-semibold ${colors?.text}`}>Exemplos:</h4>
                  <div className="flex flex-wrap gap-2">
                    {material.examples.map((example, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-white px-4 py-2 text-sm text-[#4F4F4F] shadow-sm"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Listas detalhadas de Recicláveis e Não Recicláveis */}
                {(material.recyclables || material.nonRecyclables) && (
                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {material.recyclables && (
                      <div className="rounded-2xl border-2 border-green-200 bg-white p-6">
                        <div className="mb-4 flex items-center gap-2">
                          <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <h4 className="text-lg font-bold text-green-700">Recicláveis</h4>
                        </div>
                        <ul className="space-y-2">
                          {material.recyclables.map((item, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[#4F4F4F]">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {material.nonRecyclables && (
                      <div className="rounded-2xl border-2 border-red-200 bg-white p-6">
                        <div className="mb-4 flex items-center gap-2">
                          <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          <h4 className="text-lg font-bold text-red-700">Não Recicláveis</h4>
                        </div>
                        <ul className="space-y-2">
                          {material.nonRecyclables.map((item, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[#4F4F4F]">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-500"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="mb-8 rounded-3xl bg-yellow-50 p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-2xl font-bold text-yellow-700">Material não encontrado</h3>
                  <p className="text-[#4F4F4F]">
                    Não temos informações específicas sobre &quot;{query}&quot; em nossa base de dados.
                    Use os links do Google abaixo para obter mais informações sobre como descartar este item.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Google Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#1a1a1a]">Mais informações sobre reciclagem de &quot;{query}&quot;:</h3>

            <a
              href={googleSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
                <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="mb-1 font-semibold text-[#1a1a1a]">Pesquisar no Google</h4>
                <p className="text-sm text-[#4F4F4F]">Como reciclar e descartar {query} corretamente</p>
              </div>
              <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>

            {/* <a
              href={googleImagesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-600">
                <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="mb-1 font-semibold text-[#1a1a1a]">Ver Imagens no Google</h4>
                <p className="text-sm text-[#4F4F4F]">Exemplos visuais de reciclagem de {query}</p>
              </div>
              <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a> */}

            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(`pontos de coleta ${query} Recife`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600">
                <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="mb-1 font-semibold text-[#1a1a1a]">Encontrar Pontos de Coleta</h4>
                <p className="text-sm text-[#4F4F4F]">Veja no mapa os locais em Recife que aceitam {query}</p>
              </div>
              <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-[#2ECC71] border-t-transparent"></div>
          <p className="text-[#4F4F4F]">Carregando resultados...</p>
        </div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
