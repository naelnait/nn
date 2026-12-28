// Un seul champ pour la marque et le modèle, avec suggestions.
import { useRef, useState } from 'react';
import { certainVehicle, searchVehicles, type VehicleHit } from '../lib/vehicleSearch';

export function VehicleSearch({ id, text, picked, onText, onPick }: {
  id: string; text: string; picked: boolean; onText: (t: string) => void; onPick: (v: VehicleHit) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const items = open && !picked ? searchVehicles(text) : [];
  const nothing = !picked && text.trim().length > 1 && searchVehicles(text, 1).length === 0;
  const input = useRef<HTMLInputElement>(null);
  const chosen = useRef(false);
  // Choix fait : on quitte le champ pour refermer le clavier du téléphone, sans revalider l'ancienne saisie
  const pick = (v: VehicleHit) => { chosen.current = true; setOpen(false); input.current?.blur(); onPick(v); };
  return (
    <div className="vs">
      <input
        ref={input} id={id} type="text" autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={60} enterKeyHint="done"
        role="combobox" aria-expanded={items.length > 0} aria-autocomplete="list" aria-controls={`${id}-list`}
        aria-activedescendant={items.length ? `${id}-${active}` : undefined} aria-describedby={`${id}-help`}
        placeholder="Ex. : 208, Clio, Golf" value={text}
        onChange={(e) => { chosen.current = false; onText(e.target.value); setActive(0); setOpen(true); }}
        onFocus={(e) => { setOpen(true); e.target.select(); }}
        onBlur={() => { setOpen(false); const v = picked || chosen.current ? null : certainVehicle(text); if (v) onPick(v); }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
          if (!items.length) return;
          if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(items.length - 1, i + 1)); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
          if (e.key === 'Enter') { e.preventDefault(); pick(items[active]); }
        }}
      />
      {items.length > 0 && (
        <ul className="address-list" id={`${id}-list`} role="listbox" aria-label="Véhicules">
          {items.map((v, i) => (
            <li key={v.label} id={`${id}-${i}`} role="option" aria-selected={i === active} className={i === active ? 'active' : ''}
                onMouseDown={(e) => { e.preventDefault(); pick(v); }}>{v.label}</li>
          ))}
        </ul>
      )}
      <p id={`${id}-help`} className="vs-help" role="status">
        {nothing ? 'Je ne trouve pas ce modèle. Vous pouvez le décrire vous-même.' : ''}
      </p>
    </div>
  );
}
