export type QuizDifficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: QuizDifficulty;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "Antes de descartar papel e papelão na coleta seletiva, você deve:",
    options: [
      "Amassar bem para ocupar menos espaço",
      "Mantê-los limpos, secos e sem fita adesiva ou clipes",
      "Molhar para facilitar a compactação",
      "Misturar com papéis engordurados",
    ],
    correctIndex: 1,
    explanation:
      "Papel e papelão devem estar limpos e secos, sem clipes, grampos ou fitas adesivas, e sem amassar, para que possam ser reciclados corretamente.",
    difficulty: "easy",
  },
  {
    question: "Pilhas e baterias usadas devem ser descartadas:",
    options: [
      "No lixo comum, junto com o rejeito",
      "Na coleta seletiva normal, junto com plásticos",
      "Em pontos de coleta especializados, como farmácias e supermercados",
      "Enterradas no quintal",
    ],
    correctIndex: 2,
    explanation:
      "Pilhas e baterias contêm metais pesados e NUNCA devem ir no lixo comum. Farmácias e supermercados geralmente possuem pontos de coleta especializados.",
    difficulty: "easy",
  },
  {
    question: "Quantas vezes o vidro pode ser reciclado sem perder qualidade?",
    options: [
      "Apenas uma vez",
      "Até 5 vezes",
      "Infinitas vezes",
      "O vidro não é reciclável",
    ],
    correctIndex: 2,
    explanation:
      "O vidro é 100% reciclável e pode ser reciclado infinitas vezes sem perder suas propriedades.",
    difficulty: "easy",
  },
  {
    question: "O que você deve fazer com o óleo de cozinha usado?",
    options: [
      "Jogar na pia ou no ralo",
      "Descartar junto com o lixo orgânico",
      "Armazenar em garrafa PET e levar a um ponto de coleta",
      "Misturar com água e despejar no quintal",
    ],
    correctIndex: 2,
    explanation:
      "O óleo de cozinha usado deve ser armazenado em uma garrafa PET e levado a um ponto de coleta. Ele nunca deve ir para a pia: pode ser reciclado e transformado em biodiesel e sabão.",
    difficulty: "easy",
  },
  {
    question: "Qual destes itens é considerado rejeito (não reciclável) e deve ir no lixo comum?",
    options: [
      "Garrafa PET",
      "Lata de alumínio",
      "Fralda descartável",
      "Caixa de papelão",
    ],
    correctIndex: 2,
    explanation:
      "Fraldas e absorventes são rejeitos: não são recicláveis e devem ser embalados em saco plástico e descartados no lixo comum, nunca na coleta seletiva.",
    difficulty: "medium",
  },
  {
    question: "Lâmpadas fluorescentes exigem descarte especial porque contêm:",
    options: ["Chumbo", "Mercúrio", "Amônia", "Enxofre"],
    correctIndex: 1,
    explanation:
      "Lâmpadas fluorescentes contêm mercúrio, um metal tóxico, e por isso não podem ser descartadas no lixo comum.",
    difficulty: "medium",
  },
  {
    question: "Móveis, sofás, colchões e outros itens volumosos devem ser levados para:",
    options: [
      "A lixeira da rua",
      "As EcoEstações da EMLURB",
      "A coleta seletiva de porta em porta",
      "Qualquer terreno baldio",
    ],
    correctIndex: 1,
    explanation:
      "Itens volumosos como móveis e colchões devem ser levados às EcoEstações da EMLURB, que são preparadas para receber esse tipo de resíduo.",
    difficulty: "medium",
  },
  {
    question: "A embalagem longa vida (Tetra Pak), usada em caixinhas de leite e suco, é feita de:",
    options: [
      "Apenas papel",
      "Apenas plástico",
      "Papel, plástico e alumínio",
      "Vidro e metal",
    ],
    correctIndex: 2,
    explanation:
      "As embalagens longa vida combinam papel, plástico e alumínio em camadas, por isso exigem processos de reciclagem específicos.",
    difficulty: "medium",
  },
  {
    question:
      "Segundo o ReciclaRecife, 1 litro de óleo de cozinha descartado de forma incorreta pode contaminar:",
    options: [
      "1.000 litros de água",
      "100 mil litros de água",
      "1 milhão de litros de água",
      "10 milhões de litros de água",
    ],
    correctIndex: 2,
    explanation:
      "Um litro de óleo de cozinha pode contaminar até 1 milhão de litros de água, por isso ele nunca deve ser despejado na pia ou no ralo.",
    difficulty: "hard",
  },
  {
    question: "Por que cápsulas de café (como as de Nespresso) precisam de descarte especial?",
    options: [
      "Porque são feitas só de papel reciclável comum",
      "Porque misturam borra de café (orgânico) com invólucro de alumínio ou plástico, que precisam ser separados",
      "Porque são proibidas em qualquer coleta seletiva",
      "Porque não existe nenhum programa de reciclagem para elas",
    ],
    correctIndex: 1,
    explanation:
      "As cápsulas de café misturam um material orgânico (a borra de café) com um invólucro de alumínio ou plástico. É preciso separar os dois e, sempre que possível, usar os programas de logística reversa das próprias marcas.",
    difficulty: "hard",
  },
];
