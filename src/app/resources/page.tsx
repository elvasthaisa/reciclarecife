'use client';

import { useRouter } from "next/navigation";

export default function RecursosPage() {
  const router = useRouter();

  const mapas = [
    {
      titulo: "Encontre o Ponto Mais Perto de Você",
      descricao: "Mapa interativo com pontos de coleta em Recife",
      url: "https://recifelimpa.recife.pe.gov.br/encontre-o-ponto-mais-perto-de-voce/",
      icone: "🗺️",
      cor: "from-green-500 to-green-600"
    },
    {
      titulo: "EcoEstações no Mapa",
      descricao: "Localize as EcoEstações pelo Conecta Recife",
      url: "https://conecta.recife.pe.gov.br/mapa/leaflet?tipolocal=152",
      icone: "📍",
      cor: "from-teal-500 to-teal-600"
    }
  ];

  const programas = [
    {
      titulo: "Neoenergia - Desconto na Conta",
      descricao: "Troque materiais recicláveis por desconto na conta de energia",
      url: "https://www.neoenergia.com/web/pernambuco/w/materiais-reciclaveis-desconto-conta-energia",
      icone: "⚡",
      cor: "from-yellow-500 to-orange-500"
    }
  ];

  const feiras = [
    {
      titulo: "Feiras e Pontos Agroecológicos",
      descricao: "Locais que aceitam resíduos orgânicos para compostagem",
      url: "https://www2.recife.pe.gov.br/servico/feiras-e-pontos-agroecologicos",
      icone: "🌱",
      cor: "from-lime-500 to-green-600"
    }
  ];

  const iniciativasPrivadas = [
    {
      nome: "Recife Minhocas e Compostagem",
      descricao: "Foco em coleta de orgânicos para compostagem, oferecem oficinas e composteiras",
      aceita: "Resíduos orgânicos",
      contato: "WhatsApp: (81) 98777-0328",
      instagram: "@recifeminhocas1",
      icone: "🪱",
      cor: "from-amber-600 to-yellow-600"
    },
    {
      nome: "REEEcicle",
      descricao: "Especializada em coleta e reciclagem de resíduos eletrônicos",
      aceita: "Equipamentos eletroeletrônicos",
      contato: "WhatsApp: (81) 99833-8771",
      instagram: "@reeecicle",
      site: "https://www.reeecicle.com/",
      icone: "💻",
      cor: "from-purple-600 to-indigo-600"
    }
  ];

  const ecostacoes = [
    {
      nome: "EcoEstação Totó",
      endereco: "Rua Onze de Agosto com Rua Nelson de Sena",
      aceita: "Sólidos orgânicos",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Torrões",
      endereco: "Rua Maestro Jones Jhonsson",
      aceita: "Sólidos orgânicos",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Imbiribeira",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Campo Grande",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Torre",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Cohab",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Ibura",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    },
    {
      nome: "EcoEstação Arruda",
      endereco: "Consulte o Conecta Recife",
      aceita: "Volumosos e recicláveis (algumas aceitam orgânicos)",
      horario: "Segunda a sábado, 8h às 16h"
    }
  ];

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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium text-[#4F4F4F]">Voltar</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Page Title */}
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-4xl font-bold text-[#1a1a1a]">
              Recursos e Locais de Descarte
            </h2>
            <p className="text-lg text-[#4F4F4F]">
              Guias, mapas e informações úteis para descartar corretamente em Recife
            </p>
          </div>

          {/* Call to Action */}
          <div className="rounded-3xl bg-gradient-to-br from-[#2ECC71] to-[#6FCF97] p-8 text-center text-white shadow-xl mb-12">
            <h3 className="mb-3 text-2xl font-bold">Faça sua parte!</h3>
            <p className="mb-6 text-lg">
              Pequenas ações geram grandes impactos.<br></br> Descarte corretamente e contribua para um Recife mais limpo e sustentável.
            </p>
            <p className="mb-6 text-lg">Faça download do Guia oficial da Prefeitura do Recife e EMLURB com boas práticas de reciclagem:</p>
            <a
              href="https://recifelimpa.recife.pe.gov.br/wp-content/uploads/2024/02/EcoRecifeBoasPraticas_CartilhaDigital.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#2ECC71] shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Cartilha de Descarte
            </a>
          </div>

          {/* Mapas de Pontos */}
          <section className="mb-12">
            <h3 className="mb-4 flex items-center gap-2 text-2xl font-bold text-[#1a1a1a]">
              <span className="text-3xl">🗺️</span>
              Mapas de Pontos de Coleta
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {mapas.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.cor} text-2xl shadow-lg`}>
                    {item.icone}
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-semibold text-[#1a1a1a]">{item.titulo}</h4>
                    <p className="text-sm text-[#4F4F4F]">{item.descricao}</p>
                  </div>
                  <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              ))}
            </div>
          </section>

          {/* Programas de Incentivo */}
          <section className="mb-12">
            <h3 className="mb-4 flex items-center gap-2 text-2xl font-bold text-[#1a1a1a]">
              <span className="text-3xl">🎁</span>
              Programas de Incentivo
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {programas.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.cor} text-2xl shadow-lg`}>
                    {item.icone}
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-semibold text-[#1a1a1a]">{item.titulo}</h4>
                    <p className="text-sm text-[#4F4F4F]">{item.descricao}</p>
                  </div>
                  <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              ))}
            </div>
          </section>

          {/* Feiras Agroecológicas */}
          <section className="mb-12">
            <h3 className="mb-4 flex items-center gap-2 text-2xl font-bold text-[#1a1a1a]">
              <span className="text-3xl">🌾</span>
              Feiras e Pontos Agroecológicos
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {feiras.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.cor} text-2xl shadow-lg`}>
                    {item.icone}
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-semibold text-[#1a1a1a]">{item.titulo}</h4>
                    <p className="text-sm text-[#4F4F4F]">{item.descricao}</p>
                  </div>
                  <svg className="h-6 w-6 text-[#4F4F4F] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              ))}
            </div>
          </section>

          {/* Iniciativas Privadas/ONGs */}
          <section className="mb-12">
            <h3 className="mb-4 flex items-center gap-2 text-2xl font-bold text-[#1a1a1a]">
              <span className="text-3xl">🤝</span>
              Iniciativas Privadas e ONGs
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {iniciativasPrivadas.map((iniciativa, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${iniciativa.cor} text-2xl shadow-lg`}>
                      {iniciativa.icone}
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1 text-lg font-bold text-[#1a1a1a]">{iniciativa.nome}</h4>
                      <p className="text-sm text-[#4F4F4F]">{iniciativa.descricao}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p className="text-[#4F4F4F]">
                      <strong className="text-green-700">Aceita:</strong> {iniciativa.aceita}
                    </p>
                    <p className="text-[#4F4F4F]">
                      <strong className="text-[#1a1a1a]">📞</strong> {iniciativa.contato}
                    </p>
                    {iniciativa.instagram && (
                      <p className="text-[#4F4F4F]">
                        <strong className="text-[#1a1a1a]">📱</strong> Instagram:{" "}
                        <a
                          href={`https://instagram.com/${iniciativa.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 hover:underline"
                        >
                          {iniciativa.instagram}
                        </a>
                      </p>
                    )}
                    {iniciativa.site && (
                      <p className="mt-3">
                        <a
                          href={iniciativa.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:scale-105"
                        >
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                          Visitar site
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EcoEstações */}
          <section className="mb-12">
            <h3 className="mb-4 flex items-center gap-2 text-2xl font-bold text-[#1a1a1a]">
              <span className="text-3xl">♻️</span>
              EcoEstações (EMLURB)
            </h3>
            <div className="mb-4 rounded-2xl bg-blue-50 p-4">
              <p className="text-sm text-[#4F4F4F]">
                <strong className="text-blue-700">Horário de funcionamento:</strong> Segunda a sábado, das 8h às 16h
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ecostacoes.map((estacao, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-green-600">
                      <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#1a1a1a]">{estacao.nome}</h4>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-[#4F4F4F]">
                      <strong className="text-[#1a1a1a]">📍</strong> {estacao.endereco}
                    </p>
                    <p className="text-[#4F4F4F]">
                      <strong className="text-green-700">Aceita:</strong> {estacao.aceita}
                    </p>
                    <p className="text-[#4F4F4F]">
                      <strong className="text-[#1a1a1a]">🕐</strong> {estacao.horario}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
