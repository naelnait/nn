// 010 — Air law
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "010", id: "droit", name: "Air law",
  chapters: [
    { id: "conventions", title: "International and European law", topics: [
      { id: "chicago", title: "Chicago Convention, ICAO and freedoms of the air", view: "overview", parts: ["fuselage"],
        keywords: "Chicago 1944 ICAO sovereignty article 1 annexes SARPs differences Assembly Council Air Navigation Commission freedoms of the air cabotage IASTA IATA ticket contract of carriage",
        html: `<h2>The Chicago Convention (1944)</h2>
<p>It is the foundation of international public air law and creates <strong>ICAO</strong> (International Civil Aviation Organization, headquartered in Montreal, a UN specialised agency). It applies only to <strong>civil</strong> aircraft, not to state aircraft (military, customs, police).</p>
<div class="tw"><table><thead><tr><th>Article</th><th>Content</th></tr></thead><tbody>
<tr><td>1</td><td><strong>Complete and exclusive sovereignty</strong> of every State over the airspace above its territory (land and territorial waters)</td></tr>
<tr><td>5 and 6</td><td>Non-scheduled flights: overflight and stops without prior permission (with conditions); scheduled services: permission of the overflown State required</td></tr>
<tr><td>7</td><td>Cabotage: a State may reserve it for its own carriers</td></tr>
<tr><td>10</td><td>Landing at a customs airport if the State requires it</td></tr>
<tr><td>12</td><td>Rules of the air: each State enforces them; <strong>over the high seas, Annex 2 applies without exception</strong></td></tr>
<tr><td>17 to 20</td><td>Nationality: that of the State of Registry; one registration only; marks required</td></tr>
<tr><td>29</td><td>Documents carried on board</td></tr>
<tr><td>31 to 33</td><td>Certificate of airworthiness and licences issued or validated by the State of Registry; mutual recognition if they meet at least ICAO standards</td></tr>
<tr><td>37 and 38</td><td>Adoption of standards; obligation to notify <strong>differences</strong></td></tr></tbody></table></div>
<h2>ICAO</h2>
<ul><li><strong>Assembly</strong>: all member States, every 3 years; general policy, budget.</li>
<li><strong>Council</strong>: permanent body of 36 elected States; adopts standards and annexes, settles disputes.</li>
<li><strong>Air Navigation Commission</strong>: prepares the technical annexes.</li>
<li>Secretariat, regional offices (Paris for Europe).</li>
<li>Role: global forum of States, development of standards, compliance audits (USOAP), assistance.</li></ul>
<p>Hierarchy of texts: <strong>standards</strong> ("shall", necessary, difference to be notified), <strong>recommended practices</strong> ("should", desirable), together the <strong>SARPs</strong>, published in the <strong>19 annexes</strong>. The <strong>PANS</strong> (Doc 4444 ATM, Doc 8168 operations) and regional procedures (Doc 7030) complement them.</p>
<div class="tw"><table><tbody>
<tr><td>1 Licensing</td><td>2 Rules of the air</td><td>3 Meteorology</td><td>4 Charts</td></tr>
<tr><td>5 Units of measurement</td><td>6 Operation of aircraft</td><td>7 Nationality and registration</td><td>8 Airworthiness</td></tr>
<tr><td>9 Facilitation</td><td>10 Telecommunications</td><td>11 Air traffic services</td><td>12 Search and rescue</td></tr>
<tr><td>13 Accident investigation</td><td>14 Aerodromes</td><td>15 Aeronautical information</td><td>16 Environment</td></tr>
<tr><td>17 Security</td><td>18 Dangerous goods</td><td>19 Safety management</td><td></td></tr></tbody></table></div>
<h2>Freedoms of the air</h2>
<div class="tw"><table><tbody>
<tr><td>1st</td><td>Fly over a State without landing</td></tr>
<tr><td>2nd</td><td>Land for non-traffic purposes (technical stop)</td></tr>
<tr><td>3rd</td><td>Put down in the foreign State traffic coming from the carrier's State</td></tr>
<tr><td>4th</td><td>Take on in the foreign State traffic destined for the carrier's State</td></tr>
<tr><td>5th</td><td>Carry traffic between two foreign States on a flight that starts or ends in the carrier's State</td></tr>
<tr><td>6th</td><td>Link two foreign States via the carrier's State</td></tr>
<tr><td>7th</td><td>Link two foreign States without passing through the carrier's State</td></tr>
<tr><td>8th and 9th</td><td>Cabotage: within a foreign State, as an extension of a flight from the carrier's State (8th) or stand-alone (9th)</td></tr></tbody></table></div>
<p>Freedoms 1 and 2 are <strong>technical</strong> (transit agreement, IASTA); 3 to 5 are <strong>commercial</strong> (transport agreement). Only the first five are defined in the 1944 agreements; the others are granted by bilateral agreements. The European Union is a single market in which any Community carrier enjoys all freedoms, including cabotage.</p>
<h2>IATA</h2>
<p>The airlines' trade association (non-governmental): it represents the industry, sets commercial standards (tickets, baggage, clearing house) and defends airlines' interests. The ticket evidences the contract of carriage, but its loss or irregularity does not affect the existence of the contract. The carrier is responsible for checked baggage from check-in until it is handed back.</p>
${exam(`<ul><li>Art. 1: complete and exclusive sovereignty.</li><li>High seas: Annex 2 without exception.</li><li>Freedoms 1–2 technical, 3–5 commercial; 8–9 cabotage.</li><li>Standard = mandatory, difference notified; recommended practice = desirable.</li></ul>`)}
${quiz(
  q("A French airline carries passengers from Paris to Tokyo with a commercial stop in Seoul, where it boards passengers for Tokyo. Which freedom does it use in Seoul?", "The 5th freedom: traffic between two foreign States (Korea–Japan) on a flight that starts in the carrier's State."),
  q("Which rules apply over the high seas?", "Those of ICAO Annex 2, without exception (Article 12)."),
  q("A State cannot apply an ICAO standard. What must it do?", "Notify the difference to ICAO (Article 38); it is published in the GEN part of its AIP."),
)}` },
      { id: "securite-conventions", title: "Tokyo, Hague and Montreal conventions and carrier liability", view: "overview", parts: ["fuselage", "doors"],
        keywords: "Tokyo 1963 offences on board commander powers restraint disembarkation Hague 1970 unlawful seizure Montreal 1971 unlawful acts 1988 protocol airports Beijing 2010 Warsaw 1929 Montreal 1999 liability SDR Rome 1952 third parties on the surface",
        html: `<h2>Penal (security) conventions</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Tokyo 1963</strong></td><td>Offences and acts committed <strong>on board</strong>; jurisdiction of the State of Registry; powers of the commander</td></tr>
<tr><td><strong>The Hague 1970</strong></td><td>Unlawful seizure of aircraft (hijacking)</td></tr>
<tr><td><strong>Montreal 1971</strong></td><td>Unlawful acts against the safety of civil aviation (sabotage, destruction, false information)</td></tr>
<tr><td>Montreal Protocol 1988</td><td>Acts of violence at airports</td></tr>
<tr><td>Beijing 2010, Montreal Protocol 2014</td><td>Modernisation (aircraft used as a weapon, unruly passengers)</td></tr></tbody></table></div>
<h2>Powers of the commander (Tokyo)</h2>
<p>The aircraft is considered <strong>in flight</strong> from the moment the external doors are closed after embarkation until they are opened for disembarkation. If the commander has reasonable grounds to believe that a person has committed or is about to commit an offence or an act jeopardising safety, good order or discipline, they may:</p>
<ul><li>impose <strong>reasonable measures, including restraint</strong>, to protect the aircraft, persons and property, maintain order, or deliver the person to the authorities;</li>
<li>require or authorise the help of the crew, and accept that of passengers;</li>
<li><strong>disembark</strong> the person in any State where the aircraft lands;</li>
<li><strong>deliver</strong> the person to the authorities of a Contracting State if they believe a serious offence has been committed.</li></ul>
<p>Neither the commander, the crew nor the operator is liable for measures taken in accordance with the convention.</p>
<h2>Carrier liability (private law)</h2>
<ul><li><strong>Warsaw 1929</strong>, progressively replaced by the <strong>Montreal Convention 1999</strong>, which unifies the rules for international carriage.</li>
<li>Death or bodily injury: <strong>strict liability</strong> up to a first ceiling, reviewed every 5 years (151,880 SDR since December 2024); above that, unlimited liability unless the carrier proves it was not negligent.</li>
<li>Limits revised in 2024: delay ≈ 6,300 SDR per passenger, baggage ≈ 1,500 SDR per passenger, cargo 26 SDR per kg (SDR: IMF special drawing right).</li>
<li><strong>Rome 1952</strong>: damage caused to third parties on the surface.</li>
<li>In the EU, Regulation (EC) 261/2004 adds care and compensation for denied boarding, cancellation or long delay.</li></ul>
${exam(`<ul><li>Tokyo = on board, commander's powers; The Hague = hijacking; Montreal 1971 = sabotage; Montreal 1999 = liability.</li><li>"In flight" under Tokyo: from doors closed to doors open.</li></ul>`)}
${quiz(
  q("A passenger threatens flight safety. Can the commander disembark them in a State that is neither the departure nor the destination State?", "Yes: the Tokyo Convention allows the person to be disembarked in any State where the aircraft lands."),
  q("Which convention deals with hijacking?", "The Hague Convention (1970)."),
)}` },
      { id: "europe", title: "European regulation: EASA and applicable texts", view: "overview", parts: ["fuselage"],
        keywords: "EASA Basic Regulation 2018/1139 216/2008 hard law soft law implementing delegated regulations CS AMC GM AltMoC Part-FCL Part-MED 1178/2011 Air OPS 965/2012 Part-21 748/2012 1321/2014 SERA 923/2012 2017/373 139/2014 376/2014 996/2010",
        html: `<h2>The structure</h2>
<ul><li><strong>Basic Regulation</strong>: Regulation (EU) <strong>2018/1139</strong> (which replaced 216/2008). Adopted by the European Parliament and the Council, it establishes <strong>EASA</strong> (European Union Aviation Safety Agency) and sets the essential requirements.</li>
<li><strong>Binding rules</strong> ("hard law"): Commission implementing and delegated regulations, drafted by EASA. Directly applicable in all Member States, without transposition.</li>
<li><strong>Non-binding material</strong> ("soft law"), published directly by EASA:
<ul><li><strong>CS</strong> (certification specifications, e.g. CS-25 for large aeroplanes);</li>
<li><strong>AMC</strong> (acceptable means of compliance): following them ensures compliance; another means (<strong>AltMoC</strong>) is possible if approved by the authority;</li>
<li><strong>GM</strong> (guidance material): explanations.</li></ul></li>
<li>National authorities (DGAC in France) issue most licences and approvals and carry out oversight; EASA certifies aircraft types and inspects national authorities.</li></ul>
<h2>The main regulations</h2>
<div class="tw"><table><tbody>
<tr><td>(EU) 748/2012</td><td>Initial airworthiness: Part-21 (type certificates, design and production organisations)</td></tr>
<tr><td>(EU) 1321/2014</td><td>Continuing airworthiness: Part-M, Part-CAMO, Part-145, Part-66, Part-147</td></tr>
<tr><td>(EU) 1178/2011</td><td>Aircrew: Part-FCL (licences), Part-MED (medical fitness), Part-ORA (training organisations), Part-ARA</td></tr>
<tr><td>(EU) 965/2012</td><td>Air operations (Air OPS): ORO, CAT, SPA, NCC, NCO, SPO</td></tr>
<tr><td>(EU) 923/2012</td><td><strong>SERA</strong>: standardised European rules of the air</td></tr>
<tr><td>(EU) 2017/373</td><td>ATM/ANS service providers</td></tr>
<tr><td>(EU) 139/2014</td><td>Aerodromes</td></tr>
<tr><td>(EU) 996/2010</td><td>Safety investigation of accidents and incidents</td></tr>
<tr><td>(EU) 376/2014</td><td>Reporting, analysis and follow-up of occurrences</td></tr></tbody></table></div>
<p>The Basic Regulation does not cover state aircraft (military, customs, police, search and rescue…). Some light or historic aircraft fall under national rules.</p>
${exam(`<ul><li>Hard law: regulations (basic, implementing, delegated); soft law: CS, AMC, GM.</li><li>AMC not mandatory, but an alternative means must be approved.</li><li>FCL/MED = 1178/2011; OPS = 965/2012; SERA = 923/2012.</li></ul>`)}
${quiz(
  q("An operator wants to show compliance by a means other than the published AMC. Is it possible?", "Yes, as an alternative means of compliance (AltMoC) approved by the competent authority."),
  q("Which regulation contains the European rules of the air?", "Implementing Regulation (EU) 923/2012, known as SERA."),
)}` },
    ] },
    { id: "navigabilite", title: "Airworthiness, registration and licensing", topics: [
      { id: "certificats", title: "Type certificate and certificate of airworthiness", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "type certificate State of Design CS-25 Part-21 certificate of airworthiness State of Registry ARC airworthiness review CAMO Part-145 Part-66 damage structural integrity documents on board noise",
        html: `<h2>The certificates</h2>
<ul><li><strong>Type certificate</strong> (TC): issued by the <strong>State of Design</strong> (EASA in the EU) when the type meets the certification specifications, <strong>CS-25</strong> for large aeroplanes. It covers the design, not an individual aircraft.</li>
<li><strong>Certificate of airworthiness</strong> (CofA): specific to each aircraft, issued by the <strong>State of Registry</strong>. It attests that the aircraft conforms to its type and is in a condition for safe operation. Its validity depends on the laws of the State of Registry, which requires periodic inspections or an equivalent continuing airworthiness system.</li>
<li>In the EU, the CofA does not expire as long as the aircraft is maintained in accordance with the rules and its <strong>airworthiness review certificate</strong> (ARC) is valid (reviewed annually).</li>
<li>A certificate issued by one State is recognised by others if it meets at least the standards of Annex 8.</li>
<li>Noise certificate (Annex 16), certificate of registration, radio station licence: other aircraft-specific documents.</li></ul>
<h2>Damage</h2>
<p>After damage, the <strong>State of Registry</strong> judges whether the aircraft remains airworthy. If the damage occurs abroad, the State where the aircraft is may prevent it from leaving, informing the State of Registry; a ferry flight without passengers may be authorised.</p>
<h2>Continuing airworthiness</h2>
<ul><li>The <strong>State of Design</strong> transmits mandatory information (airworthiness directives); for aeroplanes over 5,700 kg it ensures that a continuing structural integrity programme exists, including corrosion prevention and control.</li>
<li>The operator is responsible for continuing airworthiness, through an approved organisation (<strong>CAMO</strong>). Maintenance is carried out by a <strong>Part-145</strong> organisation, with <strong>Part-66</strong> licensed engineers who sign the certificate of release to service (CRS).</li></ul>
<h2>Documents on board (international flight)</h2>
<p>Certificate of registration, certificate of airworthiness, crew licences, journey log or equivalent, radio station licence, noise certificate, copy of the AOC, passenger and cargo manifests where required, and the documents required for operations (operations manual, MEL, operational flight plan…).</p>
${a350(`<p>Certified by EASA and the FAA in 2014 under CS-25.</p>`)}
${exam(`<ul><li>TC: State of Design; CofA: State of Registry.</li><li>Airworthiness after damage: judged by the State of Registry.</li><li>Structural integrity > 5,700 kg: State of Design.</li></ul>`)}
${quiz(
  q("Who issues the certificate of airworthiness of an aircraft built in France and registered in the United States?", "The United States, the State of Registry."),
  q("Who decides whether a damaged aircraft remains airworthy?", "The State of Registry."),
)}` },
      { id: "immatriculation", title: "Nationality and registration marks", parts: ["fuselage", "fin", "wing-l"], view: "below",
        keywords: "Annex 7 nationality mark registration mark dimensions 50 cm 30 cm left wing lower surface fireproof identification plate common mark single registration SOS PAN XXX TTT",
        html: `<ul><li>Each aircraft carries a <strong>nationality mark</strong> (letters allocated by ICAO: F for France, D for Germany, N for the United States…) followed by a <strong>registration mark</strong> (letters and/or numbers) assigned by the State of Registry. If the first character of the registration mark is a letter, it is preceded by a hyphen (F-HTYA); if it is a number, there is no hyphen (N12345).</li>
<li>An aircraft can be validly registered in <strong>one State only</strong>; its registration can be transferred.</li>
<li><strong>Common mark</strong>: allocated by ICAO to a common mark registering authority, for aircraft of an international operating agency registered on other than a national basis.</li>
<li>Combinations that could be confused with distress or urgency signals (SOS, PAN, XXX, TTT) or with three-letter Q codes are prohibited.</li></ul>
<h2>Location and size (heavier-than-air aircraft)</h2>
<div class="tw"><table><tbody>
<tr><td>Wings</td><td>Once, on the <strong>lower surface of the left wing</strong> (unless it spans the whole wing), tops of the letters towards the leading edge. Height ≥ <strong>50 cm</strong></td></tr>
<tr><td>Fuselage or fin</td><td>On each side of the fuselage between wings and tail, or on the fin. Height ≥ <strong>30 cm</strong></td></tr></tbody></table></div>
<p>Characters are solid, of equal height, contrasting and legible. A fireproof <strong>identification plate</strong> bearing the nationality and registration marks is fixed in a prominent position near the main entrance.</p>
${exam(`<ul><li>Left wing, lower surface, ≥ 50 cm; fuselage or fin ≥ 30 cm.</li><li>One registration only; common mark possible.</li></ul>`)}
${quiz(
  q("Where is the registration mark on an aeroplane's wings?", "On the lower surface of the left wing, in letters at least 50 cm high."),
  q("Why would the registration F-SOSA be refused?", "It contains SOS, a combination that could be confused with a distress signal."),
)}` },
      { id: "licences", title: "Licences, ratings and medical fitness", parts: ["cockpit"], view: "cockpit",
        keywords: "Part-FCL ATPL 1500 h 500 h multi-pilot 250 h PIC 200 h cross-country 75 h instrument 100 h night age 21 CPL MPL type rating IR revalidation renewal recent experience 3 take-offs 90 days language proficiency level 4 5 6 Part-MED class 1 class 2 validity 12 months age 60 65 AeMC AME documents to carry",
        html: `<h2>Aeroplane licences (Part-FCL)</h2>
<div class="tw"><table><thead><tr><th>Licence</th><th>Age</th><th>Privileges</th></tr></thead><tbody>
<tr><td>LAPL / PPL</td><td>17</td><td>Non-remunerated flights</td></tr>
<tr><td>CPL</td><td>18</td><td>PIC of single-pilot aeroplanes in commercial air transport, co-pilot in commercial air transport</td></tr>
<tr><td>MPL</td><td>18</td><td>Co-pilot of multi-pilot aeroplanes in commercial air transport (trained in a crew environment from the start)</td></tr>
<tr><td><strong>ATPL</strong></td><td>21</td><td>PIC of multi-pilot aeroplanes in commercial air transport</td></tr></tbody></table></div>
<p>ATPL(A) experience requirements: at least <strong>1,500 h</strong> of flight time in aeroplanes, including:</p>
<ul><li>500 h in multi-pilot operations;</li>
<li>250 h as PIC, or 70 h as PIC with the remainder as PIC under supervision;</li>
<li>200 h of cross-country, of which 100 h as PIC or PIC under supervision;</li>
<li>75 h of instrument time, of which no more than 30 h on the ground (simulator);</li>
<li>100 h of night flight as PIC or co-pilot.</li></ul>
<p>Before reaching these hours, a CPL or MPL holder with a type rating, an IR and the ATPL theory exams passed holds a "frozen ATPL".</p>
<h2>Ratings</h2>
<ul><li><strong>Type rating</strong> (multi-pilot aeroplane): valid 1 year; revalidated by a proficiency check within the 3 months before expiry.</li>
<li><strong>Instrument rating</strong> (IR): valid 1 year. Prerequisites: PPL with night privileges, or CPL; 50 h cross-country as PIC.</li>
<li><strong>Revalidation</strong>: administrative action <em>within</em> the validity period, which extends it. <strong>Renewal</strong>: after expiry.</li>
<li><strong>Recent experience</strong>: to carry passengers as PIC or co-pilot, 3 take-offs, approaches and landings in the preceding 90 days on the type or in a qualified simulator.</li>
<li><strong>Language proficiency</strong> (English or the language used): level 4 valid 4 years, level 5 valid 6 years, level 6 without limit.</li>
<li>Age: in commercial air transport, no pilot duties beyond age 65; between 60 and 65, only in a multi-pilot crew (FCL.065). The former condition that the other pilot be under 60 was removed in 2015; it still appears in older question banks.</li></ul>
<h2>Medical fitness (Part-MED)</h2>
<ul><li><strong>Class 1</strong>: CPL, MPL, ATPL. Valid <strong>12 months</strong>, reduced to 6 months from age 40 in single-pilot commercial passenger operations, and from age 60.</li>
<li><strong>Class 2</strong>: PPL. Valid 60 months until age 40, 24 months from 40 to 50, 12 months thereafter.</li>
<li>Initial class 1 examination: at an aeromedical centre (AeMC); revalidations: AeMC or aeromedical examiner (AME).</li>
<li>Decrease in medical fitness: the holder must not exercise their privileges if they know they are unfit (loss of visual acuity, chronic headaches…) and must consult an AME without delay after surgery, hospital admission, regular medication or pregnancy.</li></ul>
<h2>Documents to carry</h2>
<p>Valid licence, valid medical certificate and photo identification. The pilot logbook is not required on board.</p>
${exam(`<ul><li>ATPL: age 21, 1,500 h (500 multi, 250 PIC, 200 cross-country, 75 IFR incl. 30 ground, 100 night).</li><li>Class 1: 12 months (6 months ≥ 60 or ≥ 40 single-pilot passenger CAT).</li><li>Revalidation = before expiry; renewal = after.</li><li>3 landings in 90 days.</li></ul>`)}
${quiz(
  q("A type rating expires on 30 June. The check is passed on 15 May. Is it a revalidation or a renewal?", "A revalidation: it takes place within the validity period (and within the 3 months before expiry, so the new validity runs from 30 June)."),
  q("Which medical class does an ATPL require, and how long is it valid for a 35-year-old pilot?", "Class 1, valid 12 months."),
  q("How many hours of ground instrument time can count towards the ATPL?", "No more than 30 h of the 75 h required."),
)}` },
    ] },
    { id: "regles", title: "Rules of the air (Annex 2 and SERA)", topics: [
      { id: "regles-air", title: "General rules, VMC, minimum heights and levels", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "SERA pilot-in-command authority general rules right of way head-on converging overtaking glider balloon VMC visibility distance from cloud airspace class 8 km 5 km 1500 m 1000 ft special VFR minimum heights 1000 ft 600 m 500 ft IFR 8 km 2000 ft mountainous semicircular rule odd even levels 250 kt flight plan position report TAS 5 % 2 min",
        html: `<h2>Principles</h2>
<ul><li>The <strong>pilot-in-command</strong> is responsible for the operation of the aircraft and has final authority, whether or not they are manipulating the controls. They may depart from the rules when absolutely necessary for safety (and report it); they may request an amended clearance if they cannot comply with the one received.</li>
<li>Before an IFR flight or a flight away from the vicinity of an aerodrome: study of current weather reports and forecasts, of the fuel required and of an alternative course of action.</li>
<li>No flying in dangerous proximity to another aircraft; no formation flight without agreement; no dropping, towing or aerobatics outside the permitted conditions.</li></ul>
<h2>Right of way</h2>
<ul><li><strong>Head-on</strong>: each alters heading to the <strong>right</strong>.</li>
<li><strong>Converging</strong> at about the same altitude: the aircraft that has the other <strong>on its right</strong> gives way.</li>
<li><strong>Overtaking</strong> (within 70° of the other's rear axis): the aircraft being overtaken has right of way; the overtaking aircraft passes on the <strong>right</strong>.</li>
<li>Order between categories: power-driven heavier-than-air aircraft give way to airships, sailplanes and balloons; airships to sailplanes and balloons; sailplanes to balloons; power-driven aircraft also give way to those towing. The less manoeuvrable has priority.</li>
<li>Landing: priority to the aircraft in flight or on the ground that is landing or on final approach; between two, to the lower one (without cutting in front of the other). An aircraft in distress has priority over all.</li>
<li>On the ground: a taxiing aircraft gives way to those taking off or landing; vehicles give way to aircraft.</li></ul>
<h2>VMC minima (SERA.5001)</h2>
<div class="tw"><table><thead><tr><th>Altitude band</th><th>Class</th><th>Flight visibility</th><th>Distance from cloud</th></tr></thead><tbody>
<tr><td>At and above FL100</td><td>A* to G</td><td>8 km</td><td>1,500 m horizontally, 1,000 ft vertically</td></tr>
<tr><td>Below FL100, above 3,000 ft AMSL or 1,000 ft above terrain (the higher)</td><td>A* to G</td><td>5 km</td><td>1,500 m, 1,000 ft</td></tr>
<tr><td rowspan="2">At and below 3,000 ft AMSL or 1,000 ft above terrain (the higher)</td><td>A* to E</td><td>5 km</td><td>1,500 m, 1,000 ft</td></tr>
<tr><td>F and G</td><td>5 km (may be reduced, e.g. to 1,500 m at 140 kt or less)</td><td>Clear of cloud and in sight of the surface</td></tr></tbody></table></div>
<p>* VFR flight is prohibited in class A. Unless cleared (<strong>special VFR</strong>), a VFR flight does not take off, enter the traffic circuit or enter a CTR when the ceiling is below 1,500 ft or the ground visibility below 5 km. Special VFR in a CTR: visibility ≥ 1,500 m, ceiling ≥ 600 ft, speed ≤ 140 kt, clear of cloud and in sight of the surface.</p>
<h2>Minimum heights</h2>
<ul><li>VFR: over congested areas or open-air assemblies of persons, <strong>1,000 ft</strong> above the highest obstacle within 600 m; elsewhere, <strong>500 ft</strong> above the ground or water. These heights must allow an emergency landing without undue hazard to third parties.</li>
<li>IFR: except for take-off and landing or when cleared, <strong>1,000 ft</strong> above the highest obstacle within <strong>8 km</strong> of the estimated position; <strong>2,000 ft</strong> over mountainous terrain.</li></ul>
<h2>Cruising levels (semicircular rule)</h2>
<div class="tw"><table><thead><tr><th>Magnetic track</th><th>IFR</th><th>VFR</th></tr></thead><tbody>
<tr><td>000° to 179°</td><td>Odd levels: FL 70, 90… 290, 310…</td><td>Odd + 500 ft: FL 35, 55, 75…</td></tr>
<tr><td>180° to 359°</td><td>Even levels: FL 80, 100… 300, 320…</td><td>Even + 500 ft: FL 45, 65, 85…</td></tr></tbody></table></div>
<p>Between FL290 and FL410 (RVSM), separation is 1,000 ft: odd levels 290, 310…410 eastbound, even 300, 320…400 westbound. Above FL410, 2,000 ft. An IFR flight follows these levels even in uncontrolled airspace, unless instructed otherwise by ATC. Speed limit: <strong>250 kt IAS below FL100</strong>, except in classes A and B, and for IFR in class C.</p>
<h2>Flight plan and reports</h2>
<ul><li>A flight plan is required for any controlled flight, any IFR flight in advisory airspace, any cross-border flight, and when the authority requires it. Filed at least 60 min before departure (more for some traffic flows); a flight delayed by more than 30 min (controlled) or 60 min (uncontrolled) amends or cancels its flight plan.</li>
<li>On a controlled flight, inform ATC if the speed at cruising level differs from the flight plan by <strong>± 10 kt TAS or ± Mach 0.02</strong> or more (SERA.8020; the former threshold was ± 5 % of TAS), or if the estimate for the next point, FIR boundary or destination changes by more than <strong>2 min</strong>.</li>
<li>Position reports at compulsory points: identification, position, time, level, next position and time over, ensuing significant point.</li>
<li>Closing the flight plan on arrival: identification, departure aerodrome, destination aerodrome (only for a diversion), arrival aerodrome, time of arrival.</li>
<li>Change from IFR to VFR: the pilot states "cancelling my IFR flight"; ATC does not suggest it. A controlled VFR flight that can no longer remain in VMC requests special VFR (in a CTR) or changes to IFR.</li></ul>
${exam(`<ul><li>Converging: give way to the aircraft on the right; head-on and overtaking: to the right.</li><li>VMC: 8 km at and above FL100, 5 km below; 1,500 m / 1,000 ft.</li><li>IFR: 1,000 ft / 2,000 ft within 8 km.</li><li>Track 000–179: odd; 180–359: even; VFR + 500.</li><li>Speed change: ± 10 kt TAS or M 0.02 (former rule: ± 5 %); estimate ± 2 min.</li></ul>`)}
${quiz(
  q("An IFR flight follows a magnetic track of 185°. Can it fly at FL370?", "No: from 180° to 359°, IFR levels are even (FL360 or FL380)."),
  q("What is the minimum VMC visibility at FL120 in class E?", "8 km, with 1,500 m horizontally and 1,000 ft vertically from cloud."),
  q("A glider and an aeroplane converge at the same altitude, the glider on the aeroplane's left. Who gives way?", "The aeroplane: power-driven heavier-than-air aircraft always give way to gliders, whatever their position."),
)}` },
      { id: "feux", title: "Lights, visual signals and marshallers", layers: ["feux"], view: "top",
        keywords: "SERA navigation lights 110° 140° anti-collision night beacon light signals tower steady green steady red flashing green flashing red flashing white red pyrotechnic ground signals rocking wings marshaller",
        html: `<h2>Aircraft lights</h2>
<ul><li><strong>Navigation lights</strong>: red on the left and green on the right, each over 110° forwards; white tail light over 140° (70° each side). Total: 110 + 110 + 140 = 360°.</li>
<li><strong>Anti-collision lights</strong>: mandatory at night in flight; by day depending on equipment. On the ground at night on the movement area: navigation lights and a light showing that the engines are running.</li>
<li>The pilot may switch off or dim flashing lights if they are a hazard (glare in cloud), but not the navigation lights.</li>
<li>Seeing the <strong>red</strong> light of another aircraft means seeing its left side: on a converging course it comes from your right and you give way. Seeing its <strong>green</strong> light means seeing its right side: it comes from your left, sees your red light and must give way. Red and green together: head-on, both turn right.</li></ul>
<h2>Light signals from the tower</h2>
<div class="tw"><table><thead><tr><th>Signal</th><th>Aircraft in flight</th><th>Aircraft on the ground</th></tr></thead><tbody>
<tr><td>Steady green</td><td>Cleared to land</td><td>Cleared for take-off</td></tr>
<tr><td>Steady red</td><td>Give way and continue circling</td><td>Stop</td></tr>
<tr><td>Flashing green</td><td>Return for landing (clearance will follow)</td><td>Cleared to taxi</td></tr>
<tr><td>Flashing red</td><td>Aerodrome unsafe, do not land</td><td>Taxi clear of the landing area</td></tr>
<tr><td>Flashing white</td><td>Land at this aerodrome and proceed to the apron</td><td>Return to starting point</td></tr>
<tr><td>Red pyrotechnic</td><td>Notwithstanding any previous instructions, do not land for the time being</td><td></td></tr></tbody></table></div>
<p>Acknowledgement by the aircraft: by day, rocking the wings (in flight) or moving the ailerons or rudder (on the ground); at night, switching the landing lights or navigation lights on and off twice.</p>
<h2>Marshaller signals</h2>
<ul><li>Arms raised, palms facing inwards: "this bay". Bent arms moving towards the body: "move ahead".</li>
<li>Arms crossed above the head: "stop"; crossed abruptly: emergency stop.</li>
<li>Arms extended downwards, moved up and down: "slow down".</li>
<li>Arms extended, fists coming together: "chocks inserted"; moving apart: "chocks removed".</li>
<li>A wing walker indicates that the movement into the stand remains clear on that side.</li></ul>
${exam(`<ul><li>Navigation: 110° / 110° / 140°.</li><li>Flashing green on the ground: taxi; in flight: return for landing.</li><li>Flashing white on the ground: return to starting point.</li><li>Flashing red in flight: do not land, aerodrome unsafe.</li></ul>`)}
${quiz(
  q("At night you see a green and a red light at the same height straight ahead. What is happening?", "An aircraft is approaching head-on (you see both side lights): each turns to the right."),
  q("On the ground, the tower shows you a flashing white light. What should you do?", "Return to your starting point on the aerodrome."),
)}` },
      { id: "transpondeur", title: "Transponder, ACAS and interception", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "below",
        keywords: "transponder 7500 7600 7700 2000 7000 1000 mode A C S IDENT ACAS TCAS TA RA priority over ATC interception rocking wings 121.5 MHz interception signals phraseology WILCO CAN NOT AM LOST YOU LAND",
        html: `<h2>Codes and use</h2>
<div class="tw"><table><tbody>
<tr><td><strong>7700</strong></td><td>Emergency (distress)</td></tr>
<tr><td><strong>7600</strong></td><td>Radio communication failure</td></tr>
<tr><td><strong>7500</strong></td><td>Unlawful interference</td></tr>
<tr><td>2000</td><td>Entering an area where SSR is used, without an assigned code</td></tr>
<tr><td>7000</td><td>VFR conspicuity code in Europe (without an assigned code)</td></tr>
<tr><td>1000</td><td>Conspicuity code used in Europe with Mode S identification</td></tr></tbody></table></div>
<ul><li>Unless otherwise instructed, the pilot continuously operates the most complete mode available (including pressure altitude).</li>
<li>"IDENT": only when requested by ATC.</li>
<li>Transponder unserviceable before departure: inform ATC as soon as possible and indicate it in the flight plan; ATC may allow the flight to an aerodrome where it can be repaired.</li>
<li><strong>Mode S</strong>: a unique 24-bit address per aircraft; also transmits flight data (heading, speed, selected level) and supports ADS-B.</li></ul>
<h2>ACAS (TCAS II)</h2>
<ul><li><strong>TA</strong> (traffic advisory): flags an intruder that may become a threat; improves situation awareness. The pilot searches visually for the traffic but does not manoeuvre on the basis of a TA alone. An RA is not always preceded by a TA.</li>
<li><strong>RA</strong> (resolution advisory, vertical): follow it <strong>immediately</strong>, even if it conflicts with an ATC instruction, and even if the other aircraft is in sight. Manoeuvre only as much as needed. Report to ATC ("TCAS RA") as soon as possible; ATC is not responsible for separation from that aircraft until the return is reported ("clear of conflict, returning to…").</li></ul>
<h2>Interception of a civil aircraft</h2>
<p>It is a last resort: unexplained deviation from route, unauthorised entry into a restricted area, need for identification. The intercepted aircraft shall immediately:</p>
<ol><li>follow the instructions of the interceptor, interpreting and responding to its signals;</li>
<li>notify the ATS unit if possible;</li>
<li>try to establish radio contact on <strong>121.5 MHz</strong> (emergency frequency);</li>
<li>select <strong>7700</strong> (mode A), unless otherwise instructed.</li></ol>
<div class="tw"><table><thead><tr><th>Interceptor signal</th><th>Meaning</th><th>Intercepted aircraft response</th></tr></thead><tbody>
<tr><td>Rocking wings ahead and slightly above (normally to the left), then a slow turn</td><td>"You have been intercepted, follow me"</td><td>Rock wings and follow</td></tr>
<tr><td>Abrupt climbing turn of 90° or more, without crossing the line of flight</td><td>"You may proceed"</td><td>Rock wings</td></tr>
<tr><td>Circling the aerodrome, lowering the gear, overflying the runway</td><td>"Land here"</td><td>Lower the gear, follow and land</td></tr></tbody></table></div>
<p>Phraseology of the intercepted aircraft: CALL SIGN (my call sign is…), WILCO, CAN NOT, REPEAT, AM LOST, MAYDAY, HIJACK, LAND (place name), DESCEND. Interceptor's orders: FOLLOW, DESCEND, YOU LAND, PROCEED.</p>
${exam(`<ul><li>7500 unlawful, 7600 radio, 7700 emergency.</li><li>RA: obey immediately, even against ATC, then report.</li><li>Intercepted: follow, 121.5, 7700.</li></ul>`)}
${quiz(
  q("ATC instructs a descent to FL200; at the same time TCAS commands \"CLIMB\". What should you do?", "Follow the RA immediately (climb), then inform ATC; the resolution advisory takes priority over the ATC instruction."),
  q("What code does an intercepted aircraft select when it has received no particular instruction?", "7700 in mode A."),
  q("An interceptor makes an abrupt 90° climbing turn without crossing your path. What does it mean?", "You may proceed."),
)}` },
    ] },
    { id: "procedures", title: "Instrument flight procedures (PANS-OPS)", topics: [
      { id: "departs-approches", title: "Departures, approach segments and minima", components: ["ils-ant", "mmr", "radalt"], view: "front",
        keywords: "PANS-OPS Doc 8168 straight departure 15° turning departure 394 ft PDG 3.3 % omnidirectional aircraft categories Vat A B C D E segments arrival initial intermediate final missed approach IAF IF FAF FAP MAPt MOC MSA 25 NM 1000 ft OCA OCH DA DH MDA MDH visual manoeuvring circling straight-in 30°",
        html: `<h2>Departures</h2>
<ul><li><strong>Straight departure</strong>: initial track within <strong>15°</strong> of the runway centreline. <strong>Turning departure</strong>: more than 15°; no turn before <strong>120 m (394 ft)</strong> above the departure end of the runway (DER), in practice 400 ft.</li>
<li>Standard procedure design gradient (<strong>PDG</strong>): <strong>3.3 %</strong>, i.e. an obstacle identification surface at 2.5 % plus a margin of 0.8 % of the distance flown. A higher gradient is published where obstacles require it.</li>
<li><strong>Omnidirectional departure</strong>: without track guidance, it provides protection in all directions, possibly with sectors to avoid or specific gradients.</li>
<li>The pilot must not accept a radar vector that would take them below the minimum altitudes; outside radar vectoring, obstacle clearance remains their responsibility.</li></ul>
<h2>Aircraft categories</h2>
<p>Classified by <strong>Vat</strong> (1.3 × stall speed in landing configuration at maximum landing mass, or 1.23 × VSR): A &lt; 91 kt; B 91–120 kt; C 121–140 kt; D 141–165 kt; E 166–210 kt. It determines the speeds and manoeuvring areas (circling, missed approach) and therefore the minima.</p>
<h2>Instrument approach segments</h2>
<div class="tw"><table><thead><tr><th>Segment</th><th>From … to</th><th>Purpose</th></tr></thead><tbody>
<tr><td>Arrival</td><td>Last en-route point → IAF</td><td>Transition from cruise, often via a STAR</td></tr>
<tr><td>Initial</td><td>IAF → IF</td><td>Entry manoeuvres (DME arc, reversal procedure, racetrack); minimum obstacle clearance (MOC) 300 m (984 ft)</td></tr>
<tr><td>Intermediate</td><td>IF → FAF or FAP</td><td>Speed and configuration adjustment; MOC 150 m (492 ft)</td></tr>
<tr><td>Final</td><td>FAF (non-precision) or FAP (precision) → MAPt or runway</td><td>Alignment and descent; optimum gradient 3° (5.2 %)</td></tr>
<tr><td>Missed approach</td><td>MAPt → holding point or new approach</td><td>Nominal climb gradient 2.5 %</td></tr></tbody></table></div>
<p>The <strong>FAP</strong> is the point where the intermediate approach altitude intercepts the nominal glide path. A missed approach may be started before the MAPt, but the MAPt must be crossed at a height at least equal to the one required.</p>
<h2>Minima</h2>
<ul><li><strong>OCA/OCH</strong>: obstacle clearance altitude (height), calculated by the procedure designer for each category. The OCH is referenced to the <strong>runway threshold</strong> for a precision approach or a straight-in approach whose threshold is more than 2 m (7 ft) below aerodrome elevation, otherwise to the <strong>aerodrome elevation</strong>, and always to the latter for circling.</li>
<li><strong>DA/DH</strong> (precision approach or approach with vertical guidance): altitude or height at which a missed approach must be initiated if the required visual reference has not been established.</li>
<li><strong>MDA/MDH</strong> (non-precision or circling approach): altitude or height below which descent must not be made without visual reference.</li>
<li>The operator sets DA/DH or MDA/MDH at least equal to OCA/OCH, increased by operational margins and never below the regulatory minima (200 ft for CAT I…).</li>
<li><strong>MSA</strong> (minimum sector altitude): clearance of at least <strong>1,000 ft (300 m)</strong> above all obstacles within a sector of <strong>25 NM</strong> around a radio aid or a point.</li></ul>
${f(`OCA = OCH + reference elevation (threshold or aerodrome)   ·   DA = OCA + operator margins`)}
<h2>Straight-in approach and circling</h2>
<ul><li><strong>Straight-in</strong> approach if the angle between the final approach track and the runway centreline is <strong>30° or less</strong> (categories A and B) or <strong>15° or less</strong> (C, D and E) and the descent gradient allows it.</li>
<li>Otherwise, <strong>visual manoeuvring</strong> (circling): the approach ends with a visual circuit within a protected area that depends on the category. If visual reference is lost, start the missed approach of the original procedure with a climbing turn towards the landing runway, then join the published track.</li>
<li>If the ILS glide path is lost during the approach, continue as a localizer-only approach if published and time permits, otherwise go around.</li></ul>
${exam(`<ul><li>Straight departure ≤ 15°; no turn before 394 ft.</li><li>PDG 3.3 %.</li><li>MOC: initial 300 m, intermediate 150 m.</li><li>MSA: 1,000 ft within 25 NM.</li><li>Precision: FAP and DA/DH; non-precision: FAF and MDA/MDH.</li></ul>`)}
${quiz(
  q("A non-precision approach has an OCH of 420 ft and the aerodrome elevation is 350 ft. What is the OCA?", "770 ft (OCH + aerodrome elevation, the reference for non-precision approaches whose threshold is not more than 7 ft below aerodrome elevation)."),
  q("An aircraft has a Vat of 138 kt. What is its category?", "Category C (121 to 140 kt)."),
  q("What margin does the MSA guarantee?", "1,000 ft above all obstacles within 25 NM."),
)}` },
      { id: "attente-altimetrie", title: "Holding patterns and altimeter setting", components: ["static", "adiru"], view: "cockpit",
        keywords: "holding pattern racetrack right turns 1 min 1 min 30 14000 ft speeds 230 240 265 kt Mach 0.83 bank 25° 3°/s parallel offset direct entry sectors 110° 70° 180° transition altitude transition level transition layer QNH QFE 1013.25 altimeter setting",
        html: `<h2>Holding pattern</h2>
<ul><li>Racetrack shape, <strong>right</strong> turns unless otherwise indicated, inbound towards the holding fix.</li>
<li>Turns at a rate of 3°/s or at 25° of bank, whichever requires the lesser bank.</li>
<li>Outbound time: <strong>1 min</strong> up to and including 14,000 ft, <strong>1 min 30</strong> above. With a DME distance, the outbound leg ends at the limiting distance.</li>
<li>Outbound timing starts <strong>over or abeam the fix</strong>, whichever occurs later (at the end of the turn if abeam cannot be determined).</li>
<li>The pilot corrects heading and timing for wind to remain within the protected airspace.</li>
<li>The minimum holding altitude ensures obstacle clearance. Aircraft are stacked 1,000 ft apart; the first to arrive is at the lowest level.</li>
<li>If an exit time is given, the pilot adjusts the pattern to leave the fix at that time.</li></ul>
<div class="tw"><table><thead><tr><th>Level</th><th>Maximum speed (ICAO)</th></tr></thead><tbody>
<tr><td>Up to and including 14,000 ft</td><td>230 kt (170 kt for categories A and B)</td></tr>
<tr><td>14,000 to 20,000 ft</td><td>240 kt</td></tr>
<tr><td>20,000 to 34,000 ft</td><td>265 kt</td></tr>
<tr><td>Above 34,000 ft</td><td>Mach 0.83</td></tr></tbody></table></div>
<h2>Entries (right-hand pattern)</h2>
<p>The sectors are defined relative to the heading on arrival at the fix, either side of a line at 70° to the inbound track, with ± 5° of flexibility.</p>
<ul><li><strong>Sector 1, parallel entry</strong> (110°): at the fix, turn outwards onto the parallel outbound heading for the appropriate time, then turn towards the holding side to intercept the inbound track or return to the fix; on the second arrival, turn right into the pattern.</li>
<li><strong>Sector 2, offset entry</strong> (70°): at the fix, fly a track 30° from the reciprocal of the inbound track, on the holding side, for the appropriate time, then turn right onto the inbound track.</li>
<li><strong>Sector 3, direct entry</strong> (180°): at the fix, turn right directly into the pattern.</li></ul>
<h2>Altimeter setting</h2>
<ul><li><strong>Transition altitude</strong> (TA): the altitude at or below which vertical position is expressed as <strong>altitude</strong> (QNH setting). Published in the AIP and on charts (not in the ATIS); generally not below 3,000 ft.</li>
<li><strong>Transition level</strong> (TL): the lowest flight level available above the transition altitude; set by ATC according to the QNH and announced (ATIS, approach clearance).</li>
<li><strong>Transition layer</strong>: between TA and TL. In the climb, the standard setting (1013.25 hPa) is set at the TA and levels are used; in the descent, QNH is set when passing the TL and altitudes are used.</li>
<li>The QNH is given in the taxi clearance, the approach clearance and when entering the circuit; it is rounded <strong>down</strong> to the nearest whole hectopascal.</li>
<li>Once cleared for the approach and the descent has started, the pilot may set the QNH above the TL, unless a flight level above the TA is expected.</li>
<li>QFE: pressure at aerodrome level (height above the aerodrome), used in some countries.</li></ul>
${exam(`<ul><li>1 min ≤ 14,000 ft, 1 min 30 above.</li><li>230 / 240 / 265 kt / M0.83.</li><li>Parallel 110°, offset 70° (30°), direct 180°.</li><li>Climb: 1013 at the TA; descent: QNH at the TL.</li></ul>`)}
${quiz(
  q("When does outbound timing start in a holding pattern?", "Over or abeam the holding fix, whichever occurs later."),
  q("In the climb, when do you change from QNH to the standard setting?", "At the transition altitude."),
  q("What angle does the track of an offset entry make with the reciprocal of the inbound track?", "30°, on the holding side."),
)}` },
    ] },
    { id: "ats", title: "Air traffic services", topics: [
      { id: "espaces", title: "Airspace, ATS services and emergency phases", view: "overview", parts: ["fuselage"],
        keywords: "Annex 11 airspace classes A B C D E F G separation traffic information advisory service aerodrome approach area control FIS alerting CTR 5 NM CTA TMA FIR UIR ATIS INCERFA ALERFA DETRESFA 30 min 5 min",
        html: `<h2>The ATS services</h2>
<ul><li><strong>Air traffic control</strong>: prevent collisions between aircraft, and on the manoeuvring area with obstructions, and expedite and maintain an orderly flow of traffic. Provided by <strong>aerodrome</strong> control (tower), <strong>approach</strong> control and <strong>area</strong> control (en route).</li>
<li><strong>Flight information</strong> (FIS): useful advice and information (weather, status of facilities, traffic).</li>
<li><strong>Alerting</strong>: notify search and rescue organisations and assist them.</li>
<li><strong>Advisory</strong>: in class F, it suggests separation to IFR flights; it issues no clearances, only advice ("advise", "suggest").</li></ul>
<p>The tower also controls persons and vehicles on the manoeuvring area. The movement area comprises the manoeuvring area (runways and taxiways) and the aprons. A runway is "vacated" when the whole aircraft is beyond the relevant runway-holding position.</p>
<h2>Airspace classes</h2>
<div class="tw"><table><thead><tr><th>Class</th><th>Flights allowed</th><th>Separation</th><th>Clearance, radio</th></tr></thead><tbody>
<tr><td>A</td><td>IFR only</td><td>All separated</td><td>Clearance, continuous radio contact</td></tr>
<tr><td>B</td><td>IFR and VFR</td><td>All separated from all</td><td>Clearance, radio for all</td></tr>
<tr><td>C</td><td>IFR and VFR</td><td>IFR separated from IFR and VFR; VFR separated from IFR, information on other VFR</td><td>Clearance, radio for all</td></tr>
<tr><td>D</td><td>IFR and VFR</td><td>IFR separated from IFR; traffic information for the rest</td><td>Clearance, radio for all</td></tr>
<tr><td>E</td><td>IFR and VFR</td><td>IFR separated from IFR; information as far as practical</td><td>Clearance and radio for IFR only</td></tr>
<tr><td>F</td><td>IFR and VFR</td><td>Advisory service for participating IFR</td><td>No clearance</td></tr>
<tr><td>G</td><td>IFR and VFR</td><td>None; flight information</td><td>No clearance (radio required for IFR under SERA)</td></tr></tbody></table></div>
<h2>Structures</h2>
<ul><li><strong>FIR/UIR</strong>: flight information regions (lower and upper).</li>
<li><strong>CTA</strong> (control area) and <strong>TMA</strong> (terminal control area): lower limit at least 200 m (700 ft) above the ground.</li>
<li><strong>CTR</strong> (control zone): starts at the surface; extends laterally at least <strong>5 NM</strong> from the centre of the aerodrome in the directions from which approaches may be made.</li>
<li><strong>ATIS</strong>: automatic broadcast of information (runway in use, type of approach, wind, visibility, present weather, cloud, temperature, QNH, essential information), identified by a letter, preferably on a discrete VHF frequency (or a VOR).</li>
<li>Before taxiing, the aircraft receives in this order: runway, wind, QNH, temperature (turbine-engined aircraft), visibility or RVR, time.</li></ul>
<h2>Emergency phases (alerting service)</h2>
<div class="tw"><table><tbody>
<tr><td><strong>INCERFA</strong> (uncertainty)</td><td>No communication within <strong>30 min</strong> after the expected time, or aircraft not arrived 30 min after its estimated time</td></tr>
<tr><td><strong>ALERFA</strong> (alert)</td><td>Enquiries during the uncertainty phase have failed; an aircraft cleared to land has not landed within <strong>5 min</strong> of the expected time and contact has not been re-established; operating efficiency impaired; unlawful interference</td></tr>
<tr><td><strong>DETRESFA</strong> (distress)</td><td>Enquiries during the alert phase have failed; fuel considered exhausted; forced landing likely or made</td></tr></tbody></table></div>
${exam(`<ul><li>A: IFR only; B: all separated; C: IFR separated from all; D: IFR/IFR; E: VFR without clearance.</li><li>CTR ≥ 5 NM; CTA floor ≥ 700 ft.</li><li>INCERFA 30 min; ALERFA 5 min after expected landing time.</li></ul>`)}
${quiz(
  q("In class D, is an IFR flight separated from a VFR flight?", "No: in class D, IFR flights are separated only from IFR flights; they receive traffic information about VFR flights."),
  q("An aircraft cleared to land has not landed 5 min after the expected time and no longer answers. Which phase is declared?", "The alert phase (ALERFA)."),
  q("Does a VFR flight need a clearance to cross class E airspace?", "No: in class E, only IFR flights are controlled."),
)}` },
      { id: "separation", title: "Separation, wake turbulence and ATC procedures (Doc 4444)", overlays: ["vortex"], view: "wake",
        keywords: "Doc 4444 vertical separation 1000 ft RVSM FL290 FL410 2000 ft horizontal longitudinal lateral radar 5 NM 3 NM Mach number technique wake turbulence categories H M L J 136 000 kg 7 000 kg minima 4 5 6 NM 2 min 3 min radar vectoring heading speed control 4 NM readback position report fuel dumping",
        html: `<h2>Separation</h2>
<ul><li><strong>Vertical</strong>: 1,000 ft up to FL290; from FL290 to FL410, 1,000 ft between <strong>RVSM</strong>-approved aircraft (otherwise 2,000 ft); 2,000 ft above FL410.</li>
<li><strong>Horizontal longitudinal</strong>: interval in time or distance on the same track; with the <strong>Mach number technique</strong>, the pilot holds the cleared true Mach and requests ATC approval before any change; a temporary change forced by turbulence is reported as soon as possible.</li>
<li><strong>Lateral</strong>: different routes or separate geographical areas; for example at least 15° and 15 NM from a VOR, 30° and 15 NM from an NDB.</li>
<li><strong>Radar</strong>: generally 5 NM, reducible to 3 NM in approach, even 2.5 NM on final under certain conditions.</li></ul>
<h2>Wake turbulence</h2>
<div class="tw"><table><thead><tr><th>ICAO category</th><th>Maximum take-off mass</th></tr></thead><tbody>
<tr><td>Super (J)</td><td>A380 (specifically designated)</td></tr>
<tr><td>Heavy (H)</td><td>≥ 136,000 kg</td></tr>
<tr><td>Medium (M)</td><td>Between 7,000 and 136,000 kg</td></tr>
<tr><td>Light (L)</td><td>≤ 7,000 kg</td></tr></tbody></table></div>
<div class="tw"><table><thead><tr><th>Leading → following</th><th>Radar minimum</th></tr></thead><tbody>
<tr><td>H → H</td><td>4 NM</td></tr><tr><td>H → M</td><td>5 NM</td></tr><tr><td>H → L</td><td>6 NM</td></tr><tr><td>M → L</td><td>5 NM</td></tr>
<tr><td>J → H / M / L</td><td>5 / 7 / 8 NM</td></tr></tbody></table></div>
<p>J → H was 6 NM before the 2020 amendment to Doc 4444. Departures (non-radar): 2 min behind a heavy aircraft for a medium or light aircraft departing from the same runway; 3 min if it departs from an intersection further along the runway. In Europe, <strong>RECAT-EU</strong> refines these categories (6 categories, A to F).</p>
<h2>ATC procedures</h2>
<ul><li><strong>Radar vectoring</strong>: by <strong>headings</strong> (ATC corrects for wind), not tracks. While vectoring an IFR flight, ATC provides obstacle clearance. End: "resume own navigation", with the position.</li>
<li>Localizer interception: angle ≤ 30° for independent parallel approaches; ≤ 45° otherwise (30° preferred in practice).</li>
<li><strong>Speed control</strong>: no adjustment imposed after <strong>4 NM</strong> from the threshold on final.</li>
<li>Transition level given before the start of the initial approach.</li>
<li>Radar identification: specific transponder code, IDENT, or a heading change of at least 30°.</li>
<li>Mandatory <strong>readback</strong>: route clearances, clearances to enter, land on, take off from, cross, hold short of or backtrack on a runway, runway in use, altimeter settings, SSR codes, level, heading and speed instructions, transition levels.</li>
<li>Position report: identification, position, time, level, next position and time, ensuing significant point (neither heading nor TAS).</li>
<li><strong>Fuel dumping</strong> in controlled airspace: inform ATC, which coordinates the route (clear of cities, preferably over water), the level (not less than 6,000 ft) and the duration.</li>
<li>After hearing another aircraft's emergency descent broadcast: continue in accordance with the current clearance and listen out for instructions.</li>
<li>The commander may refuse a runway offered for noise reasons if they consider it unsafe.</li></ul>
${a350(`<p>Maximum take-off mass of about 280 t: ICAO category "heavy" (H); in RECAT-EU, category B ("Upper Heavy").</p>`)}
${exam(`<ul><li>H ≥ 136 t; L ≤ 7 t.</li><li>H→M 5 NM, H→L 6 NM, H→H 4 NM.</li><li>No speed control within 4 NM.</li><li>Vectoring = headings; obstacles are ATC's responsibility while vectoring.</li></ul>`)}
${quiz(
  q("An A320 (category M) follows an A350 on approach. What is the minimum radar spacing?", "5 NM (H → M)."),
  q("ATC asks for a speed reduction at 3 NM from the threshold. Is it compliant?", "No: no speed adjustment should be imposed within 4 NM of the threshold on final."),
  q("Who provides obstacle clearance during IFR radar vectoring?", "The controller."),
)}` },
    ] },
    { id: "aerodromes", title: "Aeronautical information and aerodromes", topics: [
      { id: "ais", title: "Aeronautical information: AIP, NOTAM, AIRAC", parts: ["cockpit"], view: "cockpit",
        keywords: "Annex 15 AIS AIP GEN ENR AD amendment supplement AIRAC 28 days 42 days NOTAM 3 months checklist SNOWTAM GRF RWYCC ASHTAM AIC PIB movement area manoeuvring area",
        html: `<h2>The aeronautical information service (AIS)</h2>
<p>It provides the aeronautical data and information necessary for the safety, regularity and efficiency of air navigation. Each State is responsible for the information it publishes.</p>
<h2>The products</h2>
<div class="tw"><table><tbody>
<tr><td><strong>AIP</strong></td><td>Aeronautical information publication, of a lasting character. Three parts: <strong>GEN</strong> (general, regulations, <strong>differences from ICAO</strong>, units, charges), <strong>ENR</strong> (en route: airspace, routes, restricted areas, radio aids), <strong>AD</strong> (aerodromes)</td></tr>
<tr><td><strong>AIP Amendment</strong></td><td>Permanent changes</td></tr>
<tr><td><strong>AIP Supplement</strong> (SUP)</td><td>Temporary changes of long duration (3 months or more) or of short duration with extensive text or graphics</td></tr>
<tr><td><strong>NOTAM</strong></td><td>Notice distributed by telecommunication (aeronautical fixed service, AFS): establishment, condition or change of a facility, service, procedure or hazard, timely knowledge of which is essential. Temporary; beyond 3 months, an AIP Supplement replaces it. In English for international distribution</td></tr>
<tr><td><strong>AIC</strong></td><td>Aeronautical information circular: information that qualifies for neither NOTAM nor AIP (explanations, forecasts of changes). Consecutive numbering per calendar year; a checklist of AICs in force at least once a year</td></tr>
<tr><td><strong>PIB</strong></td><td>Pre-flight information bulletin: NOTAMs and information relevant to the flight, prepared before departure</td></tr></tbody></table></div>
<ul><li>A <strong>checklist of NOTAMs</strong> in force is issued at least once a month.</li>
<li><strong>AIRAC</strong>: significant changes (airspace, procedures, frequencies…) take effect on common dates, every <strong>28 days</strong>. They are distributed at least <strong>42 days</strong> in advance (56 days recommended for major changes).</li></ul>
<h2>Special NOTAMs</h2>
<ul><li><strong>SNOWTAM</strong>: runway surface condition (snow, ice, slush, water, frost) in the GRF format since November 2021: runway condition code (<strong>RWYCC</strong>, 6 to 0) per runway third, contaminant type, depth and coverage. Maximum validity 8 h. Older summaries that link a measured friction coefficient to a "braking action" describe the former format, now replaced.</li>
<li><strong>ASHTAM</strong>: volcanic activity: name of the volcano, date and time (UTC) of the eruption, colour code, extent of the ash cloud, affected levels, routes and FIRs.</li>
<li>Must be reported to the AIS: presence of wildlife hazards, failure of the aerodrome's secondary power supply, changes to aids and lights, etc.</li></ul>
${exam(`<ul><li>AIP GEN: differences from ICAO.</li><li>Amendment = permanent; SUP = temporary ≥ 3 months; NOTAM = temporary.</li><li>AIRAC: 28 days, distributed ≥ 42 days ahead.</li><li>NOTAM checklist: monthly.</li></ul>`)}
${quiz(
  q("A runway will be closed for 5 months for works. Which publication will be used?", "An AIP Supplement (temporary change of 3 months or more), possibly announced by a trigger NOTAM."),
  q("In which part of the AIP are a State's differences from ICAO standards found?", "In the GEN part."),
)}` },
      { id: "aerodromes-infra", title: "Aerodromes: characteristics, markings, lighting and fire fighting", parts: ["main-gear-*", "nose-gear"], layers: ["feux"], view: "gear",
        keywords: "Annex 14 aerodrome reference code number letter wingspan reference field length ACN PCN ACR PCR TORA TODA ASDA LDA stopway clearway strip RESA displaced threshold markings holding position pattern A B mandatory signs red runway edge lights white yellow centreline red green blue approach lighting 900 m 420 m PAPI RFF category response time 3 min",
        html: `<h2>Aerodrome reference code</h2>
<div class="tw"><table><thead><tr><th>Number</th><th>Aeroplane reference field length</th><th>Letter</th><th>Wingspan</th></tr></thead><tbody>
<tr><td>1</td><td>&lt; 800 m</td><td>A</td><td>&lt; 15 m</td></tr>
<tr><td>2</td><td>800 to 1,200 m</td><td>B</td><td>15 to 24 m</td></tr>
<tr><td>3</td><td>1,200 to 1,800 m</td><td>C</td><td>24 to 36 m</td></tr>
<tr><td>4</td><td>≥ 1,800 m</td><td>D</td><td>36 to 52 m</td></tr>
<tr><td></td><td></td><td>E</td><td>52 to 65 m</td></tr>
<tr><td></td><td></td><td>F</td><td>65 to 80 m</td></tr></tbody></table></div>
<p>The letter used to depend also on the outer main gear wheel span; it now depends on the wingspan only.</p>
<h2>Pavement strength</h2>
<ul><li><strong>ACR-PCR</strong> method (replacing ACN-PCN since late 2024) for aircraft over 5,700 kg: the aircraft may use the pavement without restriction if its <strong>ACR ≤ PCR</strong>. The PCR is published with the pavement type (R rigid, F flexible), subgrade strength (A to D), maximum tyre pressure (W to Z) and evaluation method (T technical, U using experience).</li>
<li>For 5,700 kg or less: maximum allowable mass and maximum tyre pressure.</li></ul>
<h2>Declared distances and areas</h2>
<ul><li><strong>TORA</strong>: runway length available for take-off. <strong>TODA</strong> = TORA + clearway. <strong>ASDA</strong> = TORA + stopway. <strong>LDA</strong>: length available for landing, reduced by a displaced threshold.</li>
<li><strong>Stopway</strong>: same width as the runway, able to support the aircraft during a rejected take-off.</li>
<li><strong>Clearway</strong>: a rectangular area over which the aircraft may make part of its initial climb.</li>
<li><strong>Runway strip</strong>: includes the runway and stopway; reduces damage to aircraft running off the runway and protects aircraft flying over it.</li>
<li><strong>RESA</strong> (runway end safety area): beyond the strip, at least 90 m (240 m recommended for codes 3 and 4), against undershoots and overruns.</li>
<li><strong>Rapid exit taxiways</strong>: reduce runway occupancy time (exit at up to 50–60 kt depending on design).</li>
<li>Taxiways are widened in curves so that, with the cockpit kept over the centreline, the outer wheels keep enough clearance from the edge. Edge markers and objects near runways are <strong>frangible</strong> and limited in height (propellers, engine pods).</li></ul>
<h2>Markings and signs</h2>
<ul><li>Runway markings: white; taxiway markings: yellow.</li>
<li><strong>Runway-holding position</strong>: pattern A (two solid and two dashed yellow lines; stop on the solid-line side); pattern B ("ladder") for ILS / CAT II–III holding positions. Intermediate holding position: a single dashed line.</li>
<li><strong>Mandatory instruction</strong> signs: white inscription on a <strong>red</strong> background (runway designation, CAT I/II/III holding position, road-holding position, no entry). Information signs: location in yellow on black, direction and destination in black on yellow.</li>
<li>Paved area of more than 60 m before a threshold, unfit for normal movement: yellow chevrons. Non-load-bearing shoulders: a pair of solid lines of the same colour as the taxiway centreline. Service vehicles: yellow.</li></ul>
<h2>Lights</h2>
<div class="tw"><table><tbody>
<tr><td>Precision approach lighting</td><td>Row of lights on the extended centreline over <strong>900 m</strong>, crossbar at 300 m; for CAT II/III, red side barrettes in the inner 300 m</td></tr>
<tr><td>Simple approach lighting</td><td>At least <strong>420 m</strong>, crossbar at 300 m</td></tr>
<tr><td>Threshold</td><td>Green; runway end: red</td></tr>
<tr><td>Runway edge</td><td>White; yellow over the last 600 m (or last third) of instrument runways</td></tr>
<tr><td>Runway centreline</td><td>White; alternating red and white from 900 to 300 m from the end; red over the last 300 m</td></tr>
<tr><td>Taxiways</td><td>Green centreline, blue edges</td></tr>
<tr><td>PAPI</td><td>4 lights: 2 white and 2 red = on slope; 3 white = slightly high; 4 white = too high; 3 red = slightly low; 4 red = too low</td></tr></tbody></table></div>
<p>An aerodrome beacon is provided if the aerodrome is used at night. Lights may be switched off but must be switched on again at least 1 h before an aircraft's expected arrival. The wind direction indicator is visible from the air and from the movement area.</p>
<h2>Rescue and fire fighting (RFF)</h2>
<ul><li>Level of protection (category 1 to 10) determined by the <strong>overall length</strong> and <strong>maximum fuselage width</strong> of the aeroplanes using the aerodrome.</li>
<li><strong>Response time</strong>: from the initial call to the first vehicle in position to apply foam; objective 2 min, at most <strong>3 min</strong> to the end of each runway.</li>
<li>Refuelling with passengers on board or boarding: ground equipment positioned so as to leave enough exits clear for a rapid evacuation.</li></ul>
${a350(`<p>Wingspan of 64.75 m: <strong>code letter E</strong> (just under the 65 m limit). Length of about 66.8 m and fuselage less than 7 m wide: <strong>RFF category 9</strong>.</p>`)}
${exam(`<ul><li>Code letter = wingspan.</li><li>ACR ≤ PCR.</li><li>TODA = TORA + clearway; ASDA = TORA + stopway.</li><li>Precision approach lighting 900 m, simple 420 m.</li><li>Mandatory sign red; runway edge yellow over the last 600 m; centreline red over the last 300 m.</li><li>RFF: length and width; 3 min.</li></ul>`)}
${quiz(
  q("A runway has a TORA of 3,000 m, a 200 m stopway and a 400 m clearway. What are the ASDA and TODA?", "ASDA = 3,200 m; TODA = 3,400 m."),
  q("You see 3 white lights and 1 red on the PAPI. What should you do?", "You are slightly above the slope: slightly increase the rate of descent to return to 2 whites and 2 reds."),
  q("While rolling, the runway centreline lights turn red. What does it indicate?", "Less than 300 m of runway remains."),
)}` },
    ] },
    { id: "autres", title: "Facilitation, security, search and rescue, investigation", topics: [
      { id: "surete-facilitation", title: "Facilitation (Annex 9) and security (Annex 17)", parts: ["doors", "cockpit", "cargo-doors"], view: "side",
        keywords: "Annex 9 facilitation general declaration crew member certificate manifest air waybill passport inadmissible person disinsection Annex 17 security operator security programme security control screening cockpit door weapons escorted passenger armed officer unlawful interference 7500 500 ft 1000 ft isolated parking 100 m",
        html: `<h2>Facilitation (Annex 9)</h2>
<p>Aim: speed up formalities (customs, immigration, health) while respecting the laws of States.</p>
<ul><li><strong>General declaration</strong>: may be required by a State; it includes the itinerary and a declaration of health. It is signed by the <strong>commander</strong> or an authorised agent.</li>
<li><strong>Crew member certificate</strong> (CMC): a machine-readable identity card that facilitates crew entry and departure; the licence attests professional qualification.</li>
<li><strong>Cargo manifest</strong> and <strong>air waybill</strong> (the document accompanying each cargo shipment): the responsibility of the operator or its agent.</li>
<li>A separate passport is issued to each person, regardless of age.</li>
<li><strong>Inadmissible</strong> person: the operator removes them, normally to their point of embarkation; the State tells them the reasons.</li>
<li>Disinsection according to WHO-recommended methods.</li></ul>
<h2>Security (Annex 17)</h2>
<ul><li>Each State establishes a <strong>national civil aviation security programme</strong>; each commercial air transport operator establishes, implements and maintains a <strong>written operator security programme</strong> meeting the State's requirements.</li>
<li><strong>Security control</strong>: means of <strong>preventing the introduction</strong> of weapons, explosives or dangerous articles. <strong>Screening</strong>: technical means (X-ray, detectors) to <strong>detect</strong> them. <strong>Aircraft security check</strong>: inspection of the cabin and accessible holds.</li>
<li>Hold baggage: baggage of a passenger who is not on board is not carried unless it has been subject to appropriate controls (passenger-baggage reconciliation).</li>
<li>Reinforced <strong>flight deck door</strong>, lockable and unlockable from each pilot seat; closed and locked from the closing of the external doors until they are opened, except for authorised persons.</li>
<li><strong>Weapons</strong>: in the cabin, only for authorised officers (the State informs the commander of the number of armed persons and their seats); otherwise in the hold, <strong>unloaded</strong> and inaccessible during flight.</li>
<li>Person under judicial or administrative custody: the operator and the commander are informed.</li>
<li>Aircraft subjected to unlawful interference on the ground: <strong>isolated parking position</strong> at least <strong>100 m</strong> from other stands, buildings and public areas.</li></ul>
<h2>Unlawful interference in flight</h2>
<ul><li>Select 7500 if possible; inform ATC of any significant circumstances.</li>
<li>The commander's aim: land as soon as practicable at the nearest suitable aerodrome or at an aerodrome designated by the authority.</li>
<li>If they must leave their route or level without radio contact: broadcast warnings on the VHF frequency in use or 121.5 MHz, apply the regional procedures (Doc 7030); failing these, fly at a level offset by <strong>500 ft</strong> from IFR levels where vertical separation is 1,000 ft, by <strong>1,000 ft</strong> where it is 2,000 ft.</li></ul>
${exam(`<ul><li>General declaration signed by the commander.</li><li>Security control = prevent; screening = detect.</li><li>Isolated parking ≥ 100 m.</li><li>Offset 500 ft (RVSM) / 1,000 ft.</li><li>Weapons in the hold unloaded.</li></ul>`)}
${quiz(
  q("A hijacked aircraft must leave its level without radio contact, in airspace with 1,000 ft vertical separation. At what level should it fly, failing a regional procedure?", "At a level offset by 500 ft from the IFR levels normally used."),
  q("Who must be informed of armed officers on board?", "The commander, with their number and seat locations."),
)}` },
      { id: "sar-enquetes", title: "Search and rescue (Annex 12) and accident investigation (Annex 13)", components: ["elt", "fdr", "cvr"], view: "side",
        keywords: "Annex 12 search and rescue RCC rescue coordination centre SRR region intercepting a distress message ground-air signals V X N Y ELT 406 MHz 121.5 Annex 13 accident serious incident incident definition State of Occurrence Registry Operator Design Manufacture preliminary report 30 days final report 12 months 996/2010 376/2014 72 h",
        html: `<h2>Search and rescue (Annex 12)</h2>
<ul><li>Each State provides the service within <strong>search and rescue regions</strong> (SRR), including over the high seas under regional agreements.</li>
<li>The <strong>RCC</strong> (rescue coordination centre) organises the service and coordinates operations within its region; it may rely on sub-centres.</li>
<li>A commander who intercepts a distress message: <strong>acknowledge</strong> it, <strong>record the position</strong> of the aircraft in distress, take a bearing if possible, inform the ATS unit or RCC, then, at their discretion, proceed to the position.</li>
<li>The first aircraft on scene, if it is not a SAR aircraft, takes charge of on-scene activities of the aircraft arriving later until specialised units arrive.</li>
<li><strong>ELT</strong> distress beacon: transmits on 406 MHz (satellite detection, with identification) and 121.5 MHz (homing).</li></ul>
<div class="tw"><table><thead><tr><th>Ground-air signal (survivors)</th><th>Meaning</th></tr></thead><tbody>
<tr><td>V</td><td>Require assistance</td></tr><tr><td>X</td><td>Require medical assistance</td></tr>
<tr><td>N</td><td>No</td></tr><tr><td>Y</td><td>Yes</td></tr><tr><td>↑</td><td>Proceeding in this direction</td></tr></tbody></table></div>
<p>Message understood by the aircraft: by day, rocking the wings; at night, switching the landing or navigation lights on and off twice.</p>
<h2>Accident investigation (Annex 13)</h2>
<p>The <strong>sole objective</strong> is the prevention of accidents and incidents, not the apportioning of blame or liability.</p>
<div class="tw"><table><tbody>
<tr><td><strong>Accident</strong></td><td>Between boarding and disembarkation: a person is <strong>fatally or seriously injured</strong> (by the aircraft or jet blast, excluding natural causes or stowaways); the aircraft sustains <strong>damage or structural failure</strong> that affects its characteristics and requires major repair (except engine failure or damage limited to a single engine, propellers, wing tips, antennas, tyres, brakes…); or the aircraft is <strong>missing</strong> or inaccessible</td></tr>
<tr><td><strong>Serious incident</strong></td><td>Circumstances indicating that an accident nearly occurred: near collision, controlled flight into terrain only marginally avoided, take-off aborted on a closed or occupied runway, fire, pilot incapacitation, fuel situation requiring a distress declaration, high-risk runway incursion…</td></tr>
<tr><td><strong>Incident</strong></td><td>Other occurrence associated with the operation that affects or could affect safety</td></tr></tbody></table></div>
<ul><li>The <strong>State of Occurrence</strong> institutes and conducts the investigation (it may delegate it). If the location is in the territory of no State, the <strong>State of Registry</strong> does.</li>
<li>The States of Registry, Operator, Design and Manufacture may appoint an accredited representative.</li>
<li><strong>Preliminary report</strong> within 30 days; <strong>final report</strong> made public as soon as possible, if possible within 12 months, otherwise an interim statement on each anniversary. It is sent to the States concerned (and to ICAO for aircraft over 5,700 kg).</li>
<li>Flight recorders and evidence are preserved; the commander ensures that recordings are not erased.</li>
<li>In the EU: Regulation 996/2010 (safety investigations, military aircraft excluded); Regulation 376/2014: mandatory occurrence reporting within <strong>72 h</strong>, protection of the reporter, just culture.</li></ul>
${exam(`<ul><li>Intercepting distress: acknowledge, record the position.</li><li>V assistance, X medical, N no, Y yes.</li><li>Investigation: State of Occurrence (otherwise State of Registry); aim prevention.</li><li>Preliminary report 30 days; final 12 months.</li></ul>`)}
${quiz(
  q("An engineer is seriously injured by a propeller after passengers have boarded. Accident or incident?", "An accident: a person is seriously injured by the aircraft between boarding and disembarkation."),
  q("An aircraft lands at destination with less than final reserve fuel after declaring a fuel emergency. How is the event classified?", "As a serious incident."),
  q("Who conducts the investigation of an accident over the high seas?", "The State of Registry."),
)}` },
    ] },
  ],
};
