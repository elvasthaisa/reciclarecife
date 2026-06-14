# ReciclaRecife — Descarte Inteligente

Plataforma web interativa que ajuda moradores de Recife a descobrir **como e onde descartar corretamente** seus resíduos, com mapa de pontos de coleta, conteúdo educativo e um quiz de reciclagem.

> Projeto pessoal desenvolvido para a disciplina **Atividade Extensionista II: Tecnologia Aplicada à Inclusão Digital – Projeto**, do Centro Universitário Internacional UNINTER (Escola Superior Politécnica – ESP).

🔗 **Veja em produção:** [reciclarecife-orcin.vercel.app](https://reciclarecife-orcin.vercel.app/)

---

## Objetivos de Desenvolvimento Sustentável (ODS)

Este projeto está alinhado aos ODS da ONU:

- **11. Cidades e comunidades sustentáveis**
- **12. Consumo e produção responsáveis** ✅ (foco principal)

## Objetivos do projeto

1. Desenvolver uma plataforma web interativa que auxilie os moradores de Recife a realizar corretamente o descarte de resíduos de forma adequada.
2. Mapear os pontos de coleta seletiva e ecopontos disponíveis em Recife, disponibilizando essas informações na plataforma.
3. Orientar os usuários do site, especialmente jovens e estudantes, sobre práticas sustentáveis de consumo e descarte consciente de resíduos.

---

## Funcionalidades

- 🔍 **Busca inteligente de materiais** — pesquisa por nome, sinônimos, exemplos e itens das listas de recicláveis/não recicláveis, com normalização de acentos/caixa e tolerância a erros de digitação (distância de Levenshtein).
- 💡 **Autocomplete** — sugestões em tempo real enquanto o usuário digita, com navegação por teclado.
- 📄 **Resultado detalhado por material** — instruções de descarte, exemplos, listas de itens recicláveis e não recicláveis.
- 🗺️ **Mapa interativo de pontos de coleta** — visualização dos ecopontos, cooperativas, PEVs e EcoEstações de Recife, com filtros por bairro e tipo de material. Acessível também a partir do resultado de uma busca (`/map?material=<tipo>`), já filtrado pelo tipo de resíduo pesquisado.
- 📚 **Recursos e locais** — guias oficiais, programas de incentivo, feiras agroecológicas e iniciativas privadas/ONGs de reciclagem.
- 🎮 **Quiz da reciclagem** — 10 perguntas (fáceis, médias e difíceis) sobre descarte consciente, com pontuação e melhor resultado salvo no navegador (gamificação).

---

## Tecnologias

- **[Next.js 16](https://nextjs.org/)** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** para estilização
- **[React-Leaflet](https://react-leaflet.js.org/)** + **Leaflet** + **OpenStreetMap** para o mapa interativo
  - O mapa é renderizado **apenas no client side**: o componente (`RecycleMap`) é um *client component* (`'use client'`) carregado via `next/dynamic` com `ssr: false`, evitando os problemas de SSR que o Leaflet apresenta no Next.js.
- **Jest** + **ts-jest** para testes unitários (busca, autocomplete, filtros do mapa, quiz)

---

## Dados do mapa

Os pontos exibidos no mapa (`src/data/points.ts`) foram extraídos do **Portal de Dados Abertos da Prefeitura do Recife / EMLURB**, incluindo:

- Cooperativas de materiais recicláveis
- PEVs (Pontos de Entrega Voluntária)
- EcoEstações (recicláveis, resíduos da construção, móveis e eletrodomésticos)

Cada ponto contém tipo de resíduo aceito, categoria, bairro, endereço e coordenadas (latitude/longitude), usados para posicionar os marcadores no mapa.

---

## Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx          # Home (busca, autocomplete, atalhos)
│   ├── result/            # Resultado da busca por material
│   ├── map/               # Mapa interativo de pontos de coleta
│   ├── resources/         # Recursos, guias e locais de descarte
│   └── quiz/              # Quiz de reciclagem (gamificação)
├── components/            # Componentes compartilhados (ex.: BrandLogo)
├── data/                  # Fontes de dados (materials, points, quiz)
└── utils/                 # Funções utilitárias (sugestões, autocomplete)
```

---

## Como executar

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento
npm run dev

# build de produção
npm run build
npm run start

# testes
npm test

# lint
npm run lint
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## Convenções do código

- **Código (identificadores)** em inglês: nomes de funções, variáveis, campos de interface/tipos e arquivos de dados.
- **Conteúdo visível ao usuário** em português (PT-BR): nomes de materiais, descrições, instruções, exemplos, perguntas do quiz, etc.
