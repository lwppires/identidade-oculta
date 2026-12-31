import { useEffect, useState } from 'react';
import { normalizeSheet, setMark, type ItemId, type Mark, type Sheet } from '../domain/investigation';
const STORAGE_KEY = 'investigation-notebook:v2';

function load(): Sheet {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return normalizeSheet(JSON.parse(saved));
    // Preserve eliminations from the previously selected match.
    const previous = JSON.parse(localStorage.getItem('investigation-notebook:v1') ?? 'null');
    const match = previous?.sheet?.[previous?.active ?? 0];
    if (match && typeof match === 'object' && !Array.isArray(match)) {
      return normalizeSheet(Object.fromEntries(
        Object.entries(match).filter(([, value]) => value === true).map(([id]) => [id, 'eliminated'])
      ));
    }
  } catch { /* Unavailable or invalid local data: start an empty sheet. */ }
  return {};
}

export function useInvestigation() {
  const [sheet, setSheet] = useState<Sheet>(load);
  const [storageOK, setStorageOK] = useState(true);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sheet)); setStorageOK(true); }
    catch { setStorageOK(false); }
  }, [sheet]);
  return {
    sheet, storageOK,
    toggle: (id: ItemId, mark: Mark) => setSheet(prev => setMark(prev, id, mark)),
    reset: () => setSheet({}),
  };
}
