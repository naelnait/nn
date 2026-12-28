// Calendrier mensuel : seuls les jours où il reste de la place sont cliquables.
import { useState } from 'react';
import { ChevronLeft } from './Icons';
import { addDays, dayKeyString, formatDate, sameDay, weekdayOf, zonedTime, type DayKey } from '../lib/time';

const HEAD = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const monthIndex = (d: DayKey) => d.year * 12 + d.month - 1;

export function MonthCalendar({ days, selected, tz, openOn, onSelect }: {
  days: { day: DayKey; free: boolean }[]; selected: DayKey | null; tz: string;
  /** Jour dont le mois est affiché à l'ouverture. */
  openOn?: DayKey; onSelect: (d: DayKey) => void;
}) {
  const [m, setM] = useState(() => monthIndex(selected ?? openOn ?? days[0].day));
  const [dir, setDir] = useState(''); // sens du dernier changement de mois, pour l'animation
  const turn = (by: 1 | -1) => { setDir(by > 0 ? 'next' : 'back'); setM(m + by); };
  const first: DayKey = { year: Math.floor(m / 12), month: (m % 12) + 1, day: 1 };
  const free = new Set(days.filter((d) => d.free).map((d) => dayKeyString(d.day)));
  const cells: DayKey[] = [];
  for (let d = first; monthIndex(d) === m; d = addDays(d, 1)) cells.push(d);
  const title = zonedTime(first, 720, tz).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: tz });
  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" className="cal-nav" aria-label="Mois précédent" disabled={m <= monthIndex(days[0].day)} onClick={() => turn(-1)}><ChevronLeft size={20} /></button>
        <strong aria-live="polite">{title}</strong>
        <button type="button" className="cal-nav next" aria-label="Mois suivant" disabled={m >= monthIndex(days[days.length - 1].day)} onClick={() => turn(1)}><ChevronLeft size={20} /></button>
      </div>
      <div className="cal-grid" key={m} data-dir={dir}>
        {HEAD.map((h, i) => <span key={i} className="cal-wd" aria-hidden="true">{h}</span>)}
        {cells.map((d, i) => {
          const on = !!selected && sameDay(d, selected);
          return (
            <button key={d.day} type="button" className={`cal-day${on ? ' on' : ''}`} style={i === 0 ? { gridColumnStart: weekdayOf(d) } : undefined}
                    disabled={!free.has(dayKeyString(d))} aria-pressed={on} aria-label={formatDate(zonedTime(d, 720, tz), tz)} onClick={() => onSelect(d)}>
              {d.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
