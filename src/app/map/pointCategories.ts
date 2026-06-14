import { normalize } from "@/data/materials";

export interface PointCategory {
  key: string;
  label: string;
  color: string;
}

export const POINT_CATEGORIES: PointCategory[] = [
  { key: "recyclable", label: "Recicláveis", color: "#2ECC71" },
  { key: "electronic", label: "Eletrônico", color: "#8E44AD" },
  { key: "oil", label: "Óleo de cozinha", color: "#F1C40F" },
  { key: "battery", label: "Pilhas e baterias", color: "#2980B9" },
  { key: "medication", label: "Medicamentos", color: "#E74C3C" },
  { key: "other", label: "Outros", color: "#7F8C8D" },
];

// Ordem de prioridade ao classificar um ponto que aceita vários tipos.
const MATCHERS: { key: string; pattern: RegExp }[] = [
  { key: "battery", pattern: /pilha|bateria/ },
  { key: "medication", pattern: /medicament/ },
  { key: "oil", pattern: /oleo/ },
  { key: "electronic", pattern: /eletr/ },
  { key: "recyclable", pattern: /recicl|metal|papel|plastico|pastico|vidro|isopor/ },
];

const OTHER = POINT_CATEGORIES.find((c) => c.key === "other")!;

export function getPinCategory(type: string): PointCategory {
  const normalized = normalize(type);
  const match = MATCHERS.find((item) => item.pattern.test(normalized));
  if (!match) return OTHER;
  return POINT_CATEGORIES.find((cat) => cat.key === match.key) ?? OTHER;
}
