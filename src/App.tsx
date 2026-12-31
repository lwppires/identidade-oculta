import { useRef } from 'react';
import { Check, RotateCcw, Search, X, AlertCircle } from 'lucide-react';
import { categories, TOTAL_ITEMS, marks } from './domain/investigation';
import { useInvestigation } from './hooks/useInvestigation';
import { CategoryCard } from './components/CategoryCard';

export default function App() {
  const {sheet, storageOK, toggle, reset} = useInvestigation();
  const dialog = useRef<HTMLDialogElement>(null);
  const marked = Object.keys(sheet).length;
  const counts = Object.values(sheet).reduce((result, value) => {
    if (value) result[value]++;
    return result;
  }, { eliminated: 0, doubt: 0, certain: 0 });
  function confirmReset() {
    reset();
    dialog.current?.close();
  }
  return <>
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon"><Search size={25} strokeWidth={2.2}/></div>
          <div><h1>Caderno de investigação</h1><p>Minha ficha</p></div>
        </div>
        <div className={`save-status ${!storageOK?'save-error':''}`} role="status">{storageOK?<Check size={16}/>:<AlertCircle size={16}/>}<span>{storageOK?'Salvo no dispositivo':'Não foi possível salvar'}</span></div>
      </div>
    </header>
    <main className="workspace">
      <section className="sheet-overview" aria-label="Resumo da ficha">
        <div className="overview-heading"><div><h2>Ficha de pistas</h2><p>{marked} de {TOTAL_ITEMS} pistas marcadas</p></div>
          <button className="reset-button" type="button" disabled={marked===0} onClick={()=>dialog.current?.showModal()}><RotateCcw size={17}/><span>Limpar ficha</span></button>
        </div>
        <div className="status-grid">
          {marks.map(mark=><div key={mark.id} className={`status-tile ${mark.id}`}><div className={`status-symbol ${mark.id}`}>{mark.id==='eliminated'?<X size={21}/>:mark.id==='certain'?<Check size={21}/>:<span>?</span>}</div><div><strong>{counts[mark.id]}</strong><span>{mark.label}</span></div></div>)}
        </div>
      </section>
      <p className="sheet-hint">Toque em X, ? ou ✓ para marcar. Toque novamente na mesma opção para desmarcar.</p>
      <div className="category-grid">{categories.map(category=><CategoryCard key={category.id} category={category} sheet={sheet} onToggle={toggle}/>)}</div>
      <footer>Ficha individual, salva apenas neste navegador.</footer>
    </main>
    <dialog className="reset-dialog" ref={dialog} aria-labelledby="reset-title" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="dialog-content"><div className="dialog-icon"><RotateCcw size={24}/></div><h2 id="reset-title">Limpar ficha?</h2><p>Todas as suas marcações serão apagadas. Você poderá começar uma nova partida do zero.</p>
      <div className="dialog-actions"><button className="cancel" onClick={()=>dialog.current?.close()}>Cancelar</button><button className="confirm" onClick={confirmReset}>Limpar ficha</button></div></div>
    </dialog>
  </>;
}
