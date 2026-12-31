export const categories = [
  { id: 'suspects', label: 'Suspeitos', items: [
    ['driver', 'Motorista'], ['maid', 'Empregada'], ['butler', 'Mordomo'],
    ['cook', 'Cozinheiro'], ['wife', 'Esposa'], ['gardener', 'Jardineiro'], ['neighbor', 'Vizinho'],
  ] },
  { id: 'weapons', label: 'Armas', items: [
    ['poison', 'Veneno'], ['lamp', 'Abajur'], ['revolver', 'Revólver'], ['knife', 'Faca'],
    ['shears', 'Tesoura de poda'], ['wrench', 'Chave de boca'], ['hammer', 'Martelo'],
  ] },
  { id: 'places', label: 'Locais', items: [
    ['balcony', 'Varanda'], ['office', 'Escritório'], ['hall', 'Hall central'], ['library', 'Biblioteca'],
    ['dining', 'Sala de jantar'], ['kitchen', 'Cozinha'], ['bathroom', 'Banheiro'], ['suite', 'Suíte'],
    ['bedroom', 'Quarto'], ['stairs', 'Escadaria'],
  ] },
] as const;

export type Category = typeof categories[number];
export type ItemId = Category['items'][number][0];
export type Mark = 'eliminated' | 'doubt' | 'certain';
export type Sheet = Partial<Record<ItemId, Mark>>;
export const itemIds = new Set<string>(categories.flatMap(c => c.items.map(([id]) => id)));
export const TOTAL_ITEMS = itemIds.size;
export const marks = [
  { id: 'eliminated', symbol: '×', label: 'Eliminado' },
  { id: 'doubt', symbol: '?', label: 'Dúvida' },
  { id: 'certain', symbol: '✓', label: 'Certeza' },
] as const;

export function normalizeSheet(value: unknown): Sheet {
  const sheet: Sheet = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return sheet;
  for (const [id, valueMark] of Object.entries(value)) {
    if (itemIds.has(id) && marks.some(mark => mark.id === valueMark)) {
      sheet[id as ItemId] = valueMark as Mark;
    }
  }
  return sheet;
}

export function setMark(sheet: Sheet, item: ItemId, mark: Mark): Sheet {
  const next = {...sheet};
  if (next[item] === mark) delete next[item];
  else next[item] = mark;
  return next;
}
