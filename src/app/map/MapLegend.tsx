import { POINT_CATEGORIES } from "./pointCategories";

// Legenda de cores dos pinos
export default function MapLegend() {
  return (
    <div className="absolute bottom-4 left-4 z-1000 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
      <p className="mb-2 text-xs font-semibold text-[#1a1a1a]">Tipos de ponto</p>
      <ul className="space-y-1.5">
        {POINT_CATEGORIES.map((category) => (
          <li key={category.key} className="flex items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-xs text-[#4F4F4F]">{category.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
