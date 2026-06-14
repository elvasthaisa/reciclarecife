import { CollectionPoint } from "@/data/points";
import { getPinCategory } from "./pointCategories";

export interface PointFilters {
  neighborhood: string | null;     // null = todos os bairros
  categories: string[];            // vazio = todas as categorias
}

export function filterPoints(points: CollectionPoint[], filters: PointFilters): CollectionPoint[] {
  return points.filter((point) => {
    if (filters.neighborhood && point.neighborhood !== filters.neighborhood) return false;
    if (filters.categories.length > 0 && !filters.categories.includes(getPinCategory(point.type).key)) {
      return false;
    }
    return true;
  });
}
