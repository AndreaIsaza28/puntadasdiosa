import { products, Product, catalogSections } from './catalog';

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-CO');
}

export function searchProducts(query: string, candidates: readonly Product[] = products): Product[] {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [...candidates];

  const titleMatches: Product[] = [];
  const otherMatches: Product[] = [];
  for (const product of candidates) {
    const title = normalize(product.name);
    if (words.every(word => title.includes(word))) {
      titleMatches.push(product);
    } else {
      const category = catalogSections.find(section => section.id === product.category);
      const text = normalize([product.name, product.description, product.detail, category?.name].join(' '));
      if (words.every(word => text.includes(word))) otherMatches.push(product);
    }
  }
  return [...titleMatches, ...otherMatches];
}
