import { materials, normalize } from "@/data/materials";

export interface Suggestion {
  label: string;
  key: string;
}

export function getSuggestions(term: string, limit = 6): Suggestion[] {
  const query = normalize(term);
  if (!query) return [];

  const results: Suggestion[] = [];
  for (const [key, material] of Object.entries(materials)) {
    const fields = [material.name, ...(material.synonyms ?? []), ...material.examples].map(normalize);
    if (normalize(key).includes(query) || fields.some(field => field.includes(query))) {
      results.push({ label: material.name, key });
    }
    if (results.length >= limit) break;
  }
  return results;
}
