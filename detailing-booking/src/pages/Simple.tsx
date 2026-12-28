// Version simple : trois écrans (voiture et formule, rendez-vous, coordonnées), même moteur que la version détaillée.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { backend } from '../lib/backend';
import { AddressInput } from '../components/AddressInput';
import { CarStage } from '../components/CarStage';
import { MonthCalendar } from '../components/MonthCalendar';
import { WorkGallery } from '../components/WorkGallery';
import cover from '../assets/work/gt3.webp';
import { VehicleSearch } from '../components/VehicleSearch';
import { carImage, categoryImage } from '../lib/carImages';
import { USE_DEMO_PLACES, type AddressSuggestion } from '../lib/geocode';
import { buildIcs, downloadIcs } from '../lib/ics';
import { bufferAfter, checkSlot, daySlots, rulesFrom } from '../lib/slots';
import { addDays, dayKeyOf, dayKeyString, formatDuration, formatPrice, sameDay, zonedParts, type DayKey } from '../lib/time';
import { BookingError, type BookingResult, type Interval, type LocationType, type PublicConfig, type TravelQuote } from '../lib/types';
import { CATEGORY_EXAMPLES, displayBrand, displayModel, gridPrice, resolveCategory, resolveVehicle, vehicleKey } from '../lib/vehicles';
import '../simple.css';

const FIRST_NAME: string = import.meta.env.VITE_PRO_FIRST_NAME ?? '';
const IS_TEST_LINK = import.meta.env.VITE_TEST_LINK === '1';
const SHORT_CATEGORY: Record<string, string> = { moto: 'Moto', citadine: 'Citadine', suv: 'SUV', utilitaire: 'Utilitaire' };

interface Vehicle { mode: 'search' | 'manual' | 'moto'; text: string; brand: string; model: string; chosen: string; genre: '' | 'VP' | 'CTTE' }
const NO_VEHICLE: Vehicle = { mode: 'search', text: '', brand: '', model: '', chosen: '', genre: '' };

interface Done extends BookingResult {
  firstName: string; service: string; car: string; img: string | null; start: Date; end: Date; place: string; home: boolean;
}

export function SimplePage({ hidden }: { hidden: boolean }) {
  const [config, setConfig] = useState<PublicConfig | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [busy, setBusy] = useState<Interval[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [step, setStep] = useState(0);
  const [veh, setVeh] = useState<Vehicle>(NO_VEHICLE);
  const [serviceId, setServiceId] = useState('');
  const [location, setLocation] = useState<LocationType>('home');
  const [address, setAddress] = useState<AddressSuggestion | null>(null);
  const [quote, setQuote] = useState<TravelQuote | null>(null);
  const [quoteError, setQuoteError] = useState(false);
  const [slot, setSlot] = useState<Date | null>(null);
  const [allDates, setAllDates] = useState(false);
  const [day, setDay] = useState<DayKey | null>(null);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '', acceptTerms: false, waiver: false });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<Done | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  const refresh = useCallback(async () => {
    try {
      const cfg = await backend.getPublicConfig();
      const t = new Date();
      const b = await backend.getBusy(t, new Date(t.getTime() + (cfg.settings.max_days_ahead + 2) * 86_400_000));
      setConfig(cfg); setBusy(b); setNow(t); setLoadError(false);
    } catch { setLoadError(true); }
  }, []);
  useEffect(() => { void refresh(); return backend.onAvailabilityChange(() => void refresh()); }, [refresh]);

  const settings = config?.settings;
  useEffect(() => {
    if (!settings) return;
    if (location === 'home' && !settings.home_enabled && settings.atelier_enabled) setLocation('atelier');
    if (location === 'atelier' && !settings.atelier_enabled && settings.home_enabled) setLocation('home');
  }, [settings, location]);

  useEffect(() => {
    setQuote(null); setQuoteError(false);
    if (!address || location !== 'home') return;
    let off = false;
    backend.quoteTravel(address.lat, address.lon).then((q) => !off && setQuote(q)).catch(() => !off && setQuoteError(true));
    return () => { off = true; };
  }, [address, location]);

  // Véhicule et prix
  const kind = veh.mode === 'moto' ? 'moto' : 'car';
  const res = resolveCategory(kind, veh.brand, veh.model, veh.chosen, veh.genre);
  const found = kind === 'car' ? resolveVehicle(veh.brand, veh.model) : null;
  const named = veh.brand.trim() !== '' && veh.model.trim() !== '';
  const category = named ? res.category : null;
  const carName = found ? `${displayBrand(found.brand)} ${displayModel(found.model)}` : named ? `${veh.brand.trim()} ${veh.model.trim()}` : '';
  const img = carImage(found?.brand ?? null, found?.model ?? null, category ?? (kind === 'moto' ? 'moto' : null));
  const priceOf = (s: { id: string; price_cents: number }) => gridPrice(config?.prices ?? [], s.id, category, s.price_cents);
  const service = config?.services.find((s) => s.id === serviceId) ?? null;

  // Créneaux
  const inZone = location === 'atelier' || quote?.in_zone === true;
  const buffer = settings ? bufferAfter(settings, location) : 0;
  const rules = useMemo(() => (config ? rulesFrom(config.settings, config.hours, busy, now) : null), [config, busy, now]);
  const days = useMemo(() => {
    if (!rules || !service || !settings) return [];
    const list: { day: DayKey; free: boolean; slots: Date[] }[] = [];
    let d = dayKeyOf(now, settings.timezone);
    for (let i = 0; i <= settings.max_days_ahead; i++, d = addDays(d, 1)) {
      const slots = daySlots(d, service.duration_min, buffer, rules);
      list.push({ day: d, free: slots.length > 0, slots });
    }
    return list;
  }, [rules, service, settings, buffer, now]);
  const freeDays = days.filter((d) => d.free);
  const nextThree = freeDays.slice(0, 3).map((d) => d.slots[0]);
  // Première place libre pour la formule la plus longue : elle convient donc aux autres
  const soonest = useMemo(() => {
    if (!rules || !config || !settings) return null;
    const longest = Math.max(0, ...config.services.map((s) => s.duration_min));
    let d = dayKeyOf(now, settings.timezone);
    for (let i = 0; longest && i <= settings.max_days_ahead; i++, d = addDays(d, 1)) {
      const first = daySlots(d, longest, buffer, rules)[0];
      if (first) return first;
    }
    return null;
  }, [rules, config, settings, buffer, now]);
  const daySlotsList = day ? days.find((d) => sameDay(d.day, day))?.slots ?? [] : [];

  const go = useCallback((n: number) => {
    setStep(n);
  }, []);
  // Nouvel écran : retour en haut, focus sur le titre (pas au premier affichage)
  const screen = done ? 'done' : step;
  const shown = useRef<typeof screen>(0);
  useLayoutEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    window.scrollTo({ top: 0 });
    headRef.current?.focus({ preventScroll: true });
  }, [screen]);
  // Sur téléphone, amène la photo et les prix à l'écran dès que le véhicule est reconnu
  const showPrices = () => requestAnimationFrame(() => {
    const offer = document.querySelector<HTMLElement>('.s-offer');
    if (!offer || window.innerWidth >= 900) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    offer.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  });

  // Temps réel : le créneau choisi vient d'être pris ailleurs
  useEffect(() => {
    if (!slot || !rules || !service || done) return;
    if (checkSlot(slot, service.duration_min, buffer, rules) === null) return;
    setSlot(null);
    if (step === 2) go(1);
    if (step > 0) setNotice("Ce créneau vient d'être pris. En voici d'autres.");
  }, [rules, slot, service, buffer, step, done, go]);

  if (loadError && !config) {
    return <Shell hidden={hidden}><div className="s-wrap s-state"><h1>Le calendrier ne répond pas</h1><p>Vérifiez votre connexion, puis réessayez.</p>
      <button type="button" className="s-btn" onClick={() => void refresh()}>Réessayer</button></div></Shell>;
  }
  if (!config || !settings || !rules) {
    return <Shell hidden={hidden}><div className="s-wrap s-state" role="status"><p>Un instant, j'ouvre mon agenda…</p></div></Shell>;
  }

  const tz = settings.timezone;
  const tel = settings.phone ? `tel:${settings.phone.replace(/\s/g, '')}` : '';
  const hour = (d: Date) => { const p = zonedParts(d, tz); return `${p.hour}\u00a0h${p.minute ? `\u00a0${String(p.minute).padStart(2, '0')}` : ''}`; };
  const longDay = (d: Date) => {
    const k = dayKeyOf(d, tz), today = dayKeyOf(now, tz);
    const s = d.toLocaleDateString('fr-FR', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' });
    return sameDay(k, today) ? "aujourd'hui" : sameDay(k, addDays(today, 1)) ? `demain, ${s}` : s;
  };
  const endOf = (d: Date) => new Date(d.getTime() + (service?.duration_min ?? 0) * 60_000);
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const fee = location === 'home' ? quote?.fee_cents ?? 0 : 0;
  const total = service ? priceOf(service) + fee : 0;
  const needsWaiver = !!slot && slot.getTime() < Date.now() + 14 * 86_400_000;

  if (done) {
    return (
      <Shell hidden={hidden} name={settings.business_name} tel={tel} phone={settings.phone}>
        <div className="s-wrap s-narrow">
          <h1 ref={headRef} tabIndex={-1}>C'est noté, {done.firstName}.</h1>
          <p className="s-lead">{done.home ? 'Je passe chez vous' : 'Je vous attends'} {longDay(done.start)} à {hour(done.start)}.</p>
          <div className="s-card">
            <CarStage src={done.img} label={done.car} size="sm" />
            <dl className="s-recap">
              <div><dt>Formule</dt><dd>{done.service}</dd></div>
              <div><dt>Fin prévue</dt><dd>vers {hour(done.end)}</dd></div>
              <div><dt>Adresse</dt><dd>{done.place}</dd></div>
              <div className="sum"><dt>À régler sur place</dt><dd>{formatPrice(done.total_cents)}</dd></div>
            </dl>
          </div>
          <h2>Avant ma venue</h2>
          <ul className="s-list">
            <li>Gardez les clés à portée de main.</li>
            <li>Videz l'habitacle et le coffre de vos affaires.</li>
            {done.home && <li>Si possible, prévoyez un point d'eau et une prise à proximité.</li>}
          </ul>
          <h2>Un empêchement ?</h2>
          <p>{settings.phone ? <>Appelez-moi au <a href={tel}>{settings.phone}</a>, on trouvera une autre date.</> : 'Contactez-moi, on trouvera une autre date.'}</p>
          <div className="s-actions">
            {!IS_TEST_LINK && <button type="button" className="s-btn" onClick={() => downloadIcs('rendez-vous.ics', buildIcs({
              id: done.id, start: done.start, end: done.end, title: `${settings.business_name} : ${done.service}`, location: done.place,
              description: `Total : ${formatPrice(done.total_cents)}${settings.phone ? `\nContact : ${settings.phone}` : ''}`,
            }))}>Ajouter à mon agenda</button>}
            <button type="button" className="s-link" onClick={() => {
              setDone(null); setVeh(NO_VEHICLE); setServiceId(''); setSlot(null); setDay(null); setAllDates(false);
              setForm((f) => ({ ...f, notes: '', acceptTerms: false, waiver: false })); go(0);
            }}>Réserver pour un autre véhicule</button>
          </div>
        </div>
      </Shell>
    );
  }

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!service || !slot || !category || sending || !formRef.current?.reportValidity()) return;
    setSending(true); setError('');
    try {
      const r = await backend.createBooking({
        service_id: service.id, location_type: location, start: slot,
        customer_name: form.name, email: form.email, phone: form.phone,
        vehicle_category: category, vehicle_brand: found?.brand ?? vehicleKey(veh.brand), vehicle_model: found?.model ?? vehicleKey(veh.model),
        vehicle_genre: res.needsGenre ? veh.genre : '',
        address: location === 'home' ? address?.label ?? '' : '', lat: location === 'home' ? address?.lat ?? null : null, lon: location === 'home' ? address?.lon ?? null : null,
        notes: form.notes, accept_terms: form.acceptTerms, waiver: form.waiver,
      });
      setDone({
        ...r, firstName: form.name.trim().split(/\s+/)[0], service: service.name, car: carName, img: img?.src ?? null, start: slot, end: endOf(slot),
        place: location === 'home' ? address?.label ?? '' : settings.atelier_address || "À l'atelier", home: location === 'home',
      });
    } catch (err) {
      if (err instanceof BookingError && err.code === 'SLOT_TAKEN') {
        setSlot(null); void refresh(); go(1); setNotice("Ce créneau vient d'être pris. En voici d'autres.");
      } else if (err instanceof BookingError && err.code.startsWith('VEHICLE')) { go(0); setNotice(err.message); }
      else setError(err instanceof BookingError ? err.message : "L'envoi n'a pas abouti. Réessayez, ou appelez-moi.");
    } finally { setSending(false); }
  };

  // Le bouton dit toujours ce qu'il reste à faire
  const missing = step === 0
    ? !named ? 'Indiquez votre véhicule' : !category ? (res.needsGenre ? 'Précisez voiture ou utilitaire' : 'Précisez le type de véhicule') : !service ? 'Choisissez une formule' : ''
    : step === 1 ? (!inZone ? 'Indiquez votre adresse' : !slot ? 'Choisissez un horaire' : '') : '';
  const cta = missing || (step === 0 ? 'Choisir la date' : step === 1 ? 'Continuer' : sending ? 'Un instant…' : `Réserver, ${formatPrice(total)} à payer sur place`);
  const edit = (patch: Partial<Vehicle>) => { setNotice(''); setVeh({ ...veh, ...patch }); };
  const pickSlot = (s: Date) => { setSlot(s); setNotice(''); };

  const recap = service && category && (
    <dl className="s-recap">
      <div><dt>{service.name}</dt><dd>{formatPrice(priceOf(service))}</dd></div>
      <div><dt>{carName}</dt><dd><button type="button" className="s-link" onClick={() => go(0)}>Modifier</button></dd></div>
      {slot && <div><dt>{cap(longDay(slot))}, de {hour(slot)} à {hour(endOf(slot))}</dt><dd>{step === 2 && <button type="button" className="s-link" onClick={() => go(1)}>Modifier</button>}</dd></div>}
      {location === 'home' && quote?.in_zone && address && <div><dt>Déplacement, {address.label}</dt><dd>{fee ? formatPrice(fee) : 'Offert'}</dd></div>}
      <div className="sum"><dt>Total, à régler sur place</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  );

  return (
    <Shell hidden={hidden} name={settings.business_name} tel={tel} phone={settings.phone}
      bar={
        step === 0 && !named ? null : <div className="s-bar">
          <div className="s-wrap">
            {service && category && <p className="s-bar-sum"><strong>{formatPrice(total)}</strong><span>{service.name}{slot && step > 0 ? `, ${longDay(slot)} à ${hour(slot)}` : `, ${carName}`}</span></p>}
            <button type="button" className="s-btn" disabled={!!missing || sending} aria-busy={sending}
                    onClick={() => (step === 2 ? void submit() : go(step + 1))}>{cta}</button>
          </div>
        </div>
      }>
      {step > 0 && <p className="s-back s-wrap"><button type="button" className="s-link" onClick={() => go(step - 1)}>← {step === 1 ? 'Véhicule et formule' : 'Date et adresse'}</button><span>Étape {step + 1} sur 3</span></p>}

      {step === 0 && (
        <>
          <div className="s-home">
            <figure className="s-cover"><img src={cover} width={850} height={1400} alt="Porsche 911 GT3 RS blanche sous les néons de l'atelier, reflets nets sur la carrosserie" /></figure>
            <h1 ref={headRef} tabIndex={-1}>Je viens nettoyer votre {kind === 'moto' ? 'moto' : 'voiture'} chez vous</h1>
            <section className="s-hero">
              <div className="s-hero-text">
                {veh.mode === 'search' ? (
                  <>
                    <label htmlFor="car">Votre véhicule</label>
                    <VehicleSearch id="car" text={veh.text} picked={named} onText={(t) => edit({ ...NO_VEHICLE, text: t })}
                                   onPick={(v) => { edit({ ...NO_VEHICLE, text: v.label, brand: v.brand, model: v.model }); showPrices(); }} />
                    <p className="s-alt"><button type="button" className="s-link" onClick={() => edit({ ...NO_VEHICLE, mode: 'moto' })}>C'est une moto</button>
                      <button type="button" className="s-link" onClick={() => edit({ ...NO_VEHICLE, mode: 'manual' })}>Modèle absent de la liste</button></p>
                  </>
                ) : (
                  <>
                    <div className="s-two">
                      <div><label htmlFor="brand">Marque</label><input id="brand" type="text" maxLength={60} autoComplete="off" value={veh.brand} onChange={(e) => edit({ brand: e.target.value })} /></div>
                      <div><label htmlFor="model">Modèle</label><input id="model" type="text" maxLength={60} autoComplete="off" value={veh.model} onChange={(e) => edit({ model: e.target.value })} /></div>
                    </div>
                    <p className="s-alt"><button type="button" className="s-link" onClick={() => edit(NO_VEHICLE)}>{veh.mode === 'moto' ? "C'est une voiture ou un utilitaire" : 'Revenir à la recherche'}</button></p>
                  </>
                )}
                {soonest && <p className="s-soon">Prochaine place : <strong>{longDay(soonest)} à {hour(soonest)}</strong></p>}
                <p>{FIRST_NAME && `Moi, c'est ${FIRST_NAME}. `}Je pars de Gas, à côté d'Épernon, et je me déplace de {settings.zone_a_label} à {settings.zone_b_label}. Vous me payez sur place, quand c'est fini et que vous avez fait le tour.</p>
              </div>
            </section>
            <div className="s-prices">
            {notice && <p className="s-notice" role="status">{notice}</p>}
            {named && res.needsGenre && (
              <fieldset className="s-ask">
                <legend>Voiture ou utilitaire ?</legend>
                <p>Votre modèle existe dans les deux versions. C'est écrit sur la carte grise, case J.1.</p>
                <div className="s-choices">{([['VP', 'Voiture'], ['CTTE', 'Utilitaire']] as const).map(([g, l]) => (
                  <Choice key={g} name="genre" on={veh.genre === g} onPick={() => edit({ genre: g })}><strong>{l}</strong><span>{g}</span></Choice>))}</div>
              </fieldset>
            )}
            {named && kind === 'car' && !res.needsGenre && (!res.known || (res.allowed?.length ?? 0) > 1) && (
              <fieldset className="s-ask">
                <legend>{res.known ? 'Quelle version avez-vous ?' : 'De quel type de véhicule s\'agit-il ?'}</legend>
                <div className="s-choices">{config.vehicle_categories.filter((c) => (res.allowed ? res.allowed.includes(c.code) : c.code !== 'moto')).map((c) => (
                  <Choice key={c.code} name="cat" on={category === c.code} onPick={() => edit({ chosen: c.code })}>
                    {categoryImage(c.code) && <img src={categoryImage(c.code)!} alt="" />}<strong>{c.label}</strong><span>{CATEGORY_EXAMPLES[c.code]}</span></Choice>))}</div>
              </fieldset>
            )}
            {category ? (
            <fieldset className="s-offer">
              <legend>{carName}</legend>
              <div className="s-offer-in">
              <CarStage src={img?.src ?? null} sub={img && !img.exact ? 'Photo d\'un véhicule du même type' : undefined} />
              <div className="s-offers">
                {config.services.map((s) => (
                  <Choice key={s.id} name="service" on={s.id === serviceId} onPick={() => { setNotice(''); setServiceId(s.id); }}>
                    <strong>{s.name}</strong>
                    <b className="price">{formatPrice(priceOf(s))}</b>
                    <span>{s.description} {formatDuration(s.duration_min).replace(/ /g, '\u00a0')}.</span>
                  </Choice>
                ))}
              </div>
              </div>
            </fieldset>
            ) : config.services.length > 0 && (
              <section className="s-tarifs">
                <h2 id="tarifs">Mes tarifs</h2>
                <table aria-labelledby="tarifs">
                  <thead><tr><td />{config.vehicle_categories.map((c) => <th key={c.code} scope="col">{SHORT_CATEGORY[c.code] ?? c.label}</th>)}</tr></thead>
                  <tbody>{config.services.map((s) => (
                    <tr key={s.id}><th scope="row">{s.name}</th>{config.vehicle_categories.map((c) => <td key={c.code} className="price">{formatPrice(gridPrice(config.prices, s.id, c.code, s.price_cents))}</td>)}</tr>))}</tbody>
                </table>
                <p className="s-help">Berlines et breaks au prix citadine, monospaces au prix SUV. J'ajoute seulement le carburant du trajet, affiché avant que vous réserviez.</p>
              </section>
            )}
              {config.services.length === 0 && <p>Je ne prends pas de réservation en ligne en ce moment. Appelez-moi.</p>}
            </div>
          </div>
          <WorkGallery>
            {settings.phone && <p className="s-call">Une question sur l'état de votre {kind === 'moto' ? 'moto' : 'voiture'}, une tache qui résiste ? Le plus simple est de m'appeler{'\u00a0'}: <a href={tel}>{settings.phone}</a>.</p>}
          </WorkGallery>
        </>
      )}

      {step === 1 && service && (
        <div className="s-wrap s-cols">
          <div>
            <h1 ref={headRef} tabIndex={-1}>Où et quand ?</h1>
            {settings.home_enabled && settings.atelier_enabled && (
              <div className="s-choices">
                <Choice name="loc" on={location === 'home'} onPick={() => { setLocation('home'); setSlot(null); }}><strong>Chez moi</strong></Choice>
                <Choice name="loc" on={location === 'atelier'} onPick={() => { setLocation('atelier'); setSlot(null); }}><strong>À l'atelier</strong></Choice>
              </div>
            )}
            {location === 'home' ? (
              <>
                <label htmlFor="address">Votre adresse</label>
                <AddressInput id="address" value={address} onChange={setAddress} placeholder="Numéro, rue, ville" />
                {USE_DEMO_PLACES && !address && <p className="s-help">Version de test : tapez Versailles, Rambouillet ou Chartres (Lyon est volontairement trop loin).</p>}
                {address && !quote && !quoteError && <p className="s-help" role="status">Je regarde si c'est sur ma route…</p>}
                {quoteError && <p className="s-notice" role="alert">Je n'ai pas pu vérifier cette adresse. Choisissez-la de nouveau dans la liste.</p>}
                {quote?.in_zone && <p className="s-yes" role="status">Je viens jusque chez vous. {fee ? `Le trajet coûte ${formatPrice(fee)}, c'est le carburant aller-retour.` : 'Le trajet est offert.'}</p>}
                {quote && !quote.in_zone && <p className="s-notice" role="status">C'est un peu loin pour moi. {settings.phone ? <>Appelez-moi au <a href={tel}>{settings.phone}</a>, on verra si je peux m'arranger.</> : 'Contactez-moi, on verra si je peux m\'arranger.'}</p>}
              </>
            ) : <p className="s-yes">{settings.atelier_address || "Je vous donne l'adresse à la confirmation."}</p>}

            {notice && <p className="s-notice" role="status">{notice}</p>}
            {inZone && (nextThree.length === 0 ? <p className="s-notice">Mon agenda est plein pour les {settings.max_days_ahead} prochains jours. Appelez-moi, une place peut se libérer.</p> : (
              <fieldset className="s-when">
                <legend>{allDates ? 'Choisissez un jour' : 'Mes prochaines disponibilités'}</legend>
                {!allDates ? (
                  <>
                    <div className="s-next">{nextThree.map((s) => (
                      <Choice key={s.getTime()} name="next" on={slot?.getTime() === s.getTime()} onPick={() => pickSlot(s)}>
                        <strong>{cap(longDay(s))}</strong><span>de {hour(s)} à {hour(endOf(s))}</span></Choice>))}</div>
                    <button type="button" className="s-btn quiet" onClick={() => { setAllDates(true); setDay(null); }}>Voir d'autres dates et horaires</button>
                  </>
                ) : (
                  <>
                    <MonthCalendar days={days} selected={day} tz={tz} openOn={(freeDays[3] ?? freeDays[0])?.day} onSelect={(d) => { setDay(d); setSlot(null); }} />
                    {day && (daySlotsList.length ? (
                      <div className="s-hours" key={dayKeyString(day)}>
                        <p id="h-label">À quelle heure, {longDay(daySlotsList[0])} ?</p>
                        <div role="group" aria-labelledby="h-label">{daySlotsList.map((s) => (
                          <Choice key={s.getTime()} name="hour" on={slot?.getTime() === s.getTime()} onPick={() => pickSlot(s)}><strong>{hour(s)}</strong></Choice>))}</div>
                        {slot && <p className="s-help" role="status">J'aurai fini vers {hour(endOf(slot))}.</p>}
                      </div>) : <p className="s-notice">Ce jour vient de se remplir. Choisissez-en un autre.</p>)}
                    <button type="button" className="s-link" onClick={() => setAllDates(false)}>Revenir aux prochaines disponibilités</button>
                  </>
                )}
              </fieldset>
            ))}
          </div>
          <aside className="s-card" aria-label="Votre choix"><CarStage src={img?.src ?? null} size="sm" />{recap}</aside>
        </div>
      )}

      {step === 2 && service && slot && (
        <div className="s-wrap s-cols">
          <form ref={formRef} onSubmit={submit}>
            <h1 ref={headRef} tabIndex={-1}>Vos coordonnées</h1>
            <label htmlFor="name">Votre nom</label>
            <input id="name" type="text" required minLength={2} maxLength={120} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label htmlFor="phone">Votre téléphone</label>
            <input id="phone" type="tel" required minLength={6} maxLength={30} autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-describedby="phone-h" />
            <p id="phone-h" className="s-help">Pour vous prévenir si je suis en avance ou en retard.</p>
            <label htmlFor="email">Votre e-mail</label>
            <input id="email" type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <label htmlFor="notes">Quelque chose à me signaler ? <small>Facultatif</small></label>
            <textarea id="notes" rows={3} maxLength={2000} placeholder="Taches, poils d'animaux, code d'entrée…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <label className="s-check"><input type="checkbox" required checked={form.acceptTerms} onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })} />
              <span>J'accepte les <a href="#cgv">conditions générales de vente</a>.</span></label>
            {needsWaiver && <label className="s-check"><input type="checkbox" required checked={form.waiver} onChange={(e) => setForm({ ...form, waiver: e.target.checked })} />
              <span>Je demande que la prestation soit réalisée avant la fin du délai de rétractation de 14 jours. Si j'annule après le début de la prestation, je reste redevable de la part déjà réalisée.</span></label>}
            <p className="s-help">Vos coordonnées servent uniquement à ce rendez-vous. Je les efface {settings.retention_years} ans après. <a href="#confidentialite">En savoir plus</a></p>
            {error && <p className="s-notice" role="alert">{error}</p>}
            <button type="submit" hidden />
          </form>
          <aside className="s-card show" aria-label="Récapitulatif"><CarStage src={img?.src ?? null} size="sm" />{recap}<p className="s-help">Prix TTC.</p></aside>
        </div>
      )}
    </Shell>
  );
}

/** Carte à choix unique : un vrai bouton radio, donc utilisable au clavier et au lecteur d'écran. */
function Choice({ name, on, onPick, children }: { name: string; on: boolean; onPick: () => void; children: React.ReactNode }) {
  return <label className={`s-choice${on ? ' on' : ''}`}><input type="radio" name={name} checked={on} onChange={onPick} />{children}</label>;
}

function Shell({ hidden, name, tel, phone, bar, children }: { hidden: boolean; name?: string; tel?: string; phone?: string; bar?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="simple" hidden={hidden}>
      <header className="s-top"><div className="s-wrap"><strong>{name}</strong>{tel && <a href={tel} aria-label={`Appeler le ${phone}`}>{phone}</a>}</div></header>
      <main id={hidden ? undefined : 'contenu'} tabIndex={-1}>{children}</main>
      <footer className="s-foot s-wrap"><a href="#mentions-legales">Mentions légales</a><a href="#confidentialite">Confidentialité</a><a href="#cgv">CGV</a><a href="#credits">Crédits photos</a><a href="#admin">Espace pro</a></footer>
      {bar}
    </div>
  );
}
