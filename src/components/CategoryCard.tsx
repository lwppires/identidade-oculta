import { CircleUserRound, MapPin, Search, Check, X, HelpCircle } from 'lucide-react';
import { marks, type Category, type ItemId, type Sheet, type Mark } from '../domain/investigation';

const categoryIcons = { suspects: CircleUserRound, weapons: Search, places: MapPin };
export const markIcons = { eliminated: X, doubt: HelpCircle, certain: Check };

export function CategoryCard({ category, sheet, onToggle }: {
  category: Category; sheet: Sheet; onToggle: (id: ItemId, mark: Mark) => void;
}) {
  const Icon = categoryIcons[category.id];
  const eliminated = category.items.filter(([id]) => sheet[id] === 'eliminated').length;
  return <section className="category-card" aria-label={category.label}>
    <div className="category-header">
      <div className={`category-icon ${category.id}`}><Icon size={21} strokeWidth={1.8}/></div>
      <div className="category-heading"><h2>{category.label}</h2><p>{category.items.length - eliminated} de {category.items.length} possíveis</p></div>
    </div>
    <div className="item-list">
      {category.items.map(([id, label]) => <div key={id} className={`clue-row ${sheet[id] ?? ''}`}>
        <span className="clue-label">{label}</span>
        <div className="mark-controls" role="group" aria-label={`Marcar ${label}`}>
          {marks.map(mark => {
            const MarkIcon = markIcons[mark.id];
            const selected = sheet[id] === mark.id;
            return <button key={mark.id} type="button" className={`mark-box ${mark.id} ${selected ? 'selected' : ''}`} aria-pressed={selected} aria-label={`${label}: ${mark.label}${selected ? ' (toque para remover)' : ''}`} title={mark.label} onClick={() => onToggle(id, mark.id)}>
              {mark.id === 'doubt' ? <span aria-hidden="true">?</span> : <MarkIcon size={19} strokeWidth={2.3} aria-hidden="true"/>}
            </button>;
          })}
        </div>
      </div>)}
    </div>
  </section>;
}
