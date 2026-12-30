/* ==========================================================================
   OM Lernen — 160 interaktive Fragen (MC, Zahlen-Regler, Paare, Reihenfolge,
   Formel-Lücke, Tabelle antippen, Matrix antippen, Blitz-Swipe)
   + 8 animierte Erklärvideos + 24 persönliche Spickzettel-Karten
   Grundlage: Operations Management WS 26/27 (Prof. Dr.-Ing. B. Hellingrath)
   ========================================================================== */

window.OM_TOPICS = [
  {
    id: 'intro',
    title: 'Einführung & Strategie',
    shortTitle: 'Einführung',
    image: './assets/compass-desk.jpg',
    caption: 'Leistungsziele, Produktivität, 4 V & Organisation',
    accent: '#1F456E'
  },
  {
    id: 'forecast_kausal',
    title: 'Prognose & Regression',
    shortTitle: 'Kausalprognose',
    image: './assets/drafting-curve.jpg',
    caption: 'Qualitative Methoden, MSE & Linearisierung',
    accent: '#2D6073'
  },
  {
    id: 'forecast_ts',
    title: 'Zeitreihen & Tracking',
    shortTitle: 'Zeitreihen',
    image: './assets/pendulum-clock.jpg',
    caption: 'MA, SES, DES, Holt-Winters & Tracking Signal',
    accent: '#9A6F26'
  },
  {
    id: 'process',
    title: 'Prozessdesign & Flow',
    shortTitle: 'Prozessdesign',
    image: './assets/workshop-gears.jpg',
    caption: 'Engpass, Taktzeit, Zykluszeit & Theory of Constraints',
    accent: '#B5522B'
  },
  {
    id: 'queue',
    title: 'Warteschlangen (M/M/1)',
    shortTitle: 'Warteschlangen',
    image: './assets/marble-queue.jpg',
    caption: 'Auslastung ρ, Little’s Law, VUT & Netzwerke',
    accent: '#3B567A'
  },
  {
    id: 'quality',
    title: 'Qualitätsmanagement',
    shortTitle: 'Qualität',
    image: './assets/glass-bottles.jpg',
    caption: 'Six Sigma, Q7, Regelkarten (x̄/R/p/c) & Cp/Cpk',
    accent: '#246453'
  },
  {
    id: 'inventory',
    title: 'Bestandsmanagement',
    shortTitle: 'Bestände',
    image: './assets/warehouse-crates.jpg',
    caption: 'EOQ, Sicherheitsbestand, ABC/XYZ & Newsvendor',
    accent: '#6F4E37'
  },
  {
    id: 'prodplan',
    title: 'Produktionsplanung',
    shortTitle: 'PPS & RCCP',
    image: './assets/blueprint-blocks.jpg',
    caption: 'Magisches Viereck, Chase vs. Level, MPS & RCCP',
    accent: '#4C5270'
  }
];

window.OM_VIDEOS = [
  {
    id: 'vid-short-1',
    topic: 'process',
    badge: 'Prinzip-Short',
    title: 'Der versteckte Engpass',
    subtitle: 'Warum eine einzige langsame Station den ganzen Betrieb ausbremst – anschaulich ohne trockene Formeln.',
    duration: '1:11',
    poster: './assets/workshop-gears.jpg',
    src: './assets/videos/09_short_versteckter_engpass.mp4',
    takeaway: 'Ein Prozess ist immer nur so schnell wie sein langsamster Schritt (Engpass). Optimierungen an schnellen Stationen verpuffen – erst am Engpass steigt der Output!'
  },
  {
    id: 'vid-short-2',
    topic: 'queue',
    badge: 'Prinzip-Short',
    title: 'Die Warteschlangen-Explosion',
    subtitle: 'Warum 95 % Auslastung nicht „effizient“ ist, sondern Wartezeiten plötzlich explodieren lässt.',
    duration: '1:05',
    poster: './assets/marble-queue.jpg',
    src: './assets/videos/10_short_warteschlangen_explosion.mp4',
    takeaway: 'Wartezeiten wachsen nicht linear mit der Auslastung! Ab etwa 80–90 % Auslastung schießen Schlangen und Wartezeiten extrem nach oben – Kapazitätspuffer sind kein Luxus.'
  },
  {
    id: 'vid-short-3',
    topic: 'forecast_ts',
    badge: 'Prinzip-Short',
    title: 'Die perfekte Prognose wählen',
    subtitle: 'Konstant, Trend oder Saison? So erkennst du auf einen Blick, welches Prognoseverfahren passt.',
    duration: '1:11',
    poster: './assets/pendulum-clock.jpg',
    src: './assets/videos/11_short_perfekte_prognose.mp4',
    takeaway: 'Erst das Datenmuster anschauen, dann das Verfahren wählen: Konstant → SES, klarer Trend → DES, wiederkehrende Saison → Holt-Winters, externe Treiber → Regression.'
  },
  {
    id: 'vid-short-4',
    topic: 'quality',
    badge: 'Prinzip-Short',
    title: 'Qualität: Stabil vs. Fähig',
    subtitle: 'Der wichtigste Denkfehler im Qualitätsmanagement – warum ein ruhiger Prozess trotzdem Ausschuss liefern kann.',
    duration: '1:08',
    poster: './assets/glass-bottles.jpg',
    src: './assets/videos/12_short_stabil_vs_faehig.mp4',
    takeaway: 'Statistisch stabil (Regelkarte) heißt nur „gleichmäßig ohne Ausreißer“. Erst die Prozessfähigkeit (Cp & Cpk) zeigt, ob die Produkte auch wirklich im Toleranzziel liegen.'
  },
  {
    id: 'vid-short-5',
    topic: 'inventory',
    badge: 'Prinzip-Short',
    title: 'Lager-Paradoxon & Newsvendor',
    subtitle: 'Warum manchmal mehr bestellen billiger ist – und wie Bäcker und Zeitungskioske ihre optimale Menge finden.',
    duration: '1:09',
    poster: './assets/warehouse-crates.jpg',
    src: './assets/videos/13_short_lager_paradoxon.mp4',
    takeaway: 'Bestände kosten Geld, aber Fehlbestände kosten oft noch viel mehr Marge! Wenn ein entgangener Verkauf teurer ist als übrig gebliebene Ware, lohnt sich ein Puffer über dem Durchschnitt.'
  },
  {
    id: 'vid-intro',
    topic: 'intro',
    title: 'Die 4 V, Leistungsziele & Little’s Law',
    subtitle: 'Warum niemand alle 6 Ziele gleichzeitig maximieren kann – anschaulich am Fallbeispiel MünsterRad.',
    duration: '1:02',
    poster: './assets/compass-desk.jpg',
    src: './assets/videos/01_om_grundlagen_4v.mp4',
    takeaway: 'Die 4 V (Volume, Variety, Variation, Visibility) prägen jede Operation. Und in jedem stabilen Prozess verbindet Little’s Law Bestand, Durchsatz und Durchlaufzeit: I = R × T.'
  },
  {
    id: 'vid-kausal',
    topic: 'forecast_kausal',
    title: 'Lineare Regression & Linearisierung',
    subtitle: 'Wie a und b den MSE minimieren – und wie ln(y) oder 1/x krumme Kurven gerade biegt.',
    duration: '0:56',
    poster: './assets/drafting-curve.jpg',
    src: './assets/videos/02_regression_transformation.mp4',
    takeaway: 'Lineare Regression minimiert die Summe der quadrierten Fehler (MSE). Nicht-lineare Kurven (Potenz, Exponential, Log, Hyperbel) werden erst transformiert, linear geschätzt und dann rücktransformiert.'
  },
  {
    id: 'vid-ts',
    topic: 'forecast_ts',
    title: 'Exponentielle Glättung & Tracking Signal',
    subtitle: 'Wann SES, DES oder Holt-Winters passt – und wie das Tracking Signal strukturelle Fehler entlarvt.',
    duration: '0:55',
    poster: './assets/pendulum-clock.jpg',
    src: './assets/videos/03_glaettung_tracking.mp4',
    takeaway: 'Konstant → SES (α), Trend → DES (α, β), Saison → Holt-Winters (α, β, γ). Überschreitet |TS| = |SE/SAE| die Grenze (0,51 bei φ = 0,1), stimmt das Prognosemodell nicht mehr.'
  },
  {
    id: 'vid-process',
    topic: 'process',
    title: 'Engpass, Taktzeit & Zykluszeit',
    subtitle: 'Am Druckerei-Beispiel: Warum 5 Minuten weniger Rüstzeit die Termintreue von 0 % auf 100 % drehen.',
    duration: '0:59',
    poster: './assets/workshop-gears.jpg',
    src: './assets/videos/04_engpass_taktzeit.mp4',
    takeaway: 'Der Engpass bestimmt die Zykluszeit. Ist Zykluszeit > Taktzeit, wächst der Rückstand endlos. Gewinne bringen nur Maßnahmen direkt am Engpass (Theory of Constraints).'
  },
  {
    id: 'vid-queue',
    topic: 'queue',
    title: 'M/M/1-Warteschlangen & VUT-Effekt',
    subtitle: 'Warum bei 95 % Auslastung die Wartezeit explodiert – und wie Rekursion λ* = λ/(1−p) funktioniert.',
    duration: '1:03',
    poster: './assets/marble-queue.jpg',
    src: './assets/videos/05_warteschlangen_mm1.mp4',
    takeaway: 'In M/M/1 steuert ρ = λ/μ alles: LS = ρ/(1−ρ) und LQ = ρ²/(1−ρ). Wartezeiten wachsen nicht linear, sondern explodieren gegen ∞, sobald ρ sich 1 nähert.'
  },
  {
    id: 'vid-quality',
    topic: 'quality',
    title: 'Six Sigma, Regelkarten & Cp vs. Cpk',
    subtitle: 'Hinnerk-Cola im Check: Warum 6 σ mit 1,5-σ-Shift genau 3,4 DPMO ergibt – und Cp ≥ 1 allein nicht reicht.',
    duration: '1:07',
    poster: './assets/glass-bottles.jpg',
    src: './assets/videos/06_regelkarten_cp_cpk.mp4',
    takeaway: 'Stetige Maße → x̄- & R-Karte; diskrete → p- (Anteil) & c-Karte (Fehlerzahl). Cp prüft nur die Streuung, erst Cpk prüft auch, ob der Mittelwert mittig zwischen den Toleranzgrenzen liegt.'
  },
  {
    id: 'vid-inventory',
    topic: 'inventory',
    title: 'EOQ, Bestellpunkt & Newsvendor',
    subtitle: 'Andler-Formel, Sicherheitsbestand mit √LT, Critical Ratio cu/(cu+co) und der Risk-Pooling-Effekt.',
    duration: '0:58',
    poster: './assets/warehouse-crates.jpg',
    src: './assets/videos/07_eoq_newsvendor.mp4',
    takeaway: 'EOQ x* = √(2Kμ/h) gleicht Bestell- und Lagerkosten aus. Bei Unsicherheit schützt s = μLT + z·σLT. Im Newsvendor gilt F(S*) = cu/(cu+co) – hohe Marge bedeutet S* über μ.'
  },
  {
    id: 'vid-prodplan',
    topic: 'prodplan',
    title: 'Chase vs. Level, MPS & RCCP',
    subtitle: 'MünsterRad plant den Sommer: Bedarfsverfolgung, Kapazitätsfixierung, LP-Mix und Engpass-Check.',
    duration: '1:03',
    poster: './assets/blueprint-blocks.jpg',
    src: './assets/videos/08_chase_level_rccp.mp4',
    takeaway: 'Chase vermeidet Lager (teures Personal-Auf/Ab), Level hält Personal konstant (hohe Lagerkosten), LP kombiniert beide optimal. Danach disaggregiert das MPS und RCCP prüft Engpässe.'
  }
];

window.OM_CHEATSHEET = [
  // Kap 1: Einführung
  {
    id: 'cs-intro-1',
    topic: 'intro',
    videoId: 'vid-intro',
    title: 'Produktivität & Little’s Law',
    formula: 'Produktivität = Output / Input\nLittle’s Law:   I = R × T   (Bestand = Durchsatz × Durchlaufzeit)',
    note: 'Teilproduktivität betrachtet einen Input (z. B. Arbeitsstunden), Mehrfaktorproduktivität bewertet mehrere Inputs in Euro. Little’s Law gilt für jedes stabile System.'
  },
  {
    id: 'cs-intro-2',
    topic: 'intro',
    videoId: 'vid-intro',
    title: 'Die 6 Leistungsziele & Trade-offs',
    formula: 'Qualität · Geschwindigkeit · Zuverlässigkeit\nFlexibilität · Kosten · Nachhaltigkeit (TBL)',
    note: 'Niemand maximiert alle 6 Ziele gleichzeitig (z. B. Variantenvielfalt ↔ niedrige Stückkosten). Lean und Digitalisierung verschieben die Effizienzgrenze nach außen.'
  },
  {
    id: 'cs-intro-3',
    topic: 'intro',
    videoId: 'vid-intro',
    title: 'Die 4 V der Operations',
    formula: 'Volume (Menge) · Variety (Vielfalt)\nVariation (Schwankung) · Visibility (Sichtbarkeit)',
    note: 'Hohes Volume + geringe Variety/Variation/Visibility = niedrige Stückkosten & hohe Standardisierung (Serienfertigung). Umgekehrt = flexibel, kundennah, teurer (Werkstatt).'
  },

  // Kap 2a: Kausalprognose
  {
    id: 'cs-kausal-1',
    topic: 'forecast_kausal',
    videoId: 'vid-kausal',
    title: 'Lineare Regression (a und b)',
    formula: 'ŷ(x) = a + b·x   (minimiert MSE = 1/N · Σ(ŷₙ − yₙ)²)\nb = (N·Σxₙyₙ − Σxₙ·Σyₙ) / (N·Σxₙ² − (Σxₙ)²)\na = (Σxₙ²·Σyₙ − Σxₙ·Σxₙyₙ) / (N·Σxₙ² − (Σxₙ)²)',
    note: 'Die Parameter a (Achsenabschnitt) und b (Steigung) minimieren exakt die mittlere quadratische Abweichung (MSE).'
  },
  {
    id: 'cs-kausal-2',
    topic: 'forecast_kausal',
    videoId: 'vid-kausal',
    title: 'Nicht-lineare Transformationen',
    formula: 'Potenz (a·xᵇ):        ỹ = ln(y), x̃ = ln(x), ã = ln(a)\nExponential (a·eᵇˣ):  ỹ = ln(y), ã = ln(a)\nLogarithm. (a+b·ln x): x̃ = ln(x)\nHyperbolisch (a+b/x):  x̃ = 1/x',
    note: 'Immer in 3 Schritten: (1) Daten transformieren, (2) lineare Regression schätzen, (3) bei Potenz & Exponential a = e^ã rücktransformieren!'
  },
  {
    id: 'cs-kausal-3',
    topic: 'forecast_kausal',
    videoId: 'vid-kausal',
    title: 'Qualitative Prognoseverfahren',
    formula: 'Vertriebsschätzung · Kundenbefragung\nExpertenbefragung · Delphi-Methode (anonym, mehrstufig)',
    note: 'Einsatz wenn keine geeigneten Vergangenheitsdaten vorliegen (neue Technologien) oder zur manuellen Anpassung bei Sondereffekten (z. B. Promotion).'
  },

  // Kap 2b: Zeitreihen & Tracking
  {
    id: 'cs-ts-1',
    topic: 'forecast_ts',
    videoId: 'vid-ts',
    title: 'Einfache & Doppelte Exp. Glättung',
    formula: 'SES: ŷ_{t,t+1} = α·y_t + (1−α)·ŷ_{t−1,t}\nDES: a_t = α·y_t + (1−α)(a_{t−1} + b_{t−1})\n     b_t = β·(a_t − a_{t−1}) + (1−β)·b_{t−1}\n     ŷ_{t,t+τ} = a_t + b_t·τ',
    note: 'Kleines α = träge & glatt, großes α = nervös & schnell. SES hinkt einem Trend immer hinterher — bei Trend braucht man DES!'
  },
  {
    id: 'cs-ts-2',
    topic: 'forecast_ts',
    videoId: 'vid-ts',
    title: 'Dreifache Exp. Glättung (Holt-Winters)',
    formula: 'a_t = α·(y_t / c_{t−P}) + (1−α)(a_{t−1} + b_{t−1})\nb_t = β·(a_t − a_{t−1}) + (1−β)·b_{t−1}\nc_t = γ·(y_t / a_t) + (1−γ)·c_{t−P}\nŷ_{t,t+τ} = (a_t + b_t·τ) · c_{t+τ−P}',
    note: 'Berücksichtigt Niveau (a), Trend (b) und Saisonalität (c mit Periodenlänge P). Normalisierte Saisonfaktoren haben den Durchschnitt 1,0.'
  },
  {
    id: 'cs-ts-3',
    topic: 'forecast_ts',
    videoId: 'vid-ts',
    title: 'Fehlermaße & Tracking Signal',
    formula: 'MSE = 1/T·Σε_t²  ·  MAD = 1/T·Σ|ε_t|  ·  MAPE = 1/T·Σ|ε_t|/y_t\nSE_t = φ·ε_t + (1−φ)·SE_{t−1}\nSAE_t = φ·|ε_t| + (1−φ)·SAE_{t−1}   ·   TS_t = SE_t / SAE_t',
    note: 'TS ∈ [−1, +1]. Bei φ = 0,1 gilt |TS_t| > 0,51 als Warnsignal für einen strukturellen Prognosefehler (Modell anpassen, nicht nur korrigieren!).'
  },

  // Kap 3a: Prozessdesign
  {
    id: 'cs-proc-1',
    topic: 'process',
    videoId: 'vid-process',
    title: 'Belegungszeit, Durchlauf- & Lieferzeit',
    formula: 'Belegungszeit = Rüstzeit + Bearbeitungszeit\nDurchlaufzeit = Σ Belegungszeiten (ohne Wartezeit)\nLieferzeit = Durchlaufzeit + Transportzeit',
    note: 'Die längste Belegungszeit bestimmt den Engpass (Bottleneck) und damit die maximale Kapazität des gesamten Prozesses.'
  },
  {
    id: 'cs-proc-2',
    topic: 'process',
    videoId: 'vid-process',
    title: 'Taktzeit vs. Zykluszeit',
    formula: 'Taktzeit = verfügbare Zeit / Nachfrage  (Kundentakt)\nZykluszeit = 1 / Kapazität des Engpasses (Prozesstakt)\nTermintreue braucht: Zykluszeit ≤ Taktzeit',
    note: 'Ist die Zykluszeit größer als die Taktzeit (z. B. 60,6 > 60 Min durch Ausfälle), wächst der Rückstand bei jedem Auftrag — Termintreue fällt auf 0 %!'
  },
  {
    id: 'cs-proc-3',
    topic: 'process',
    videoId: 'vid-process',
    title: 'Theory of Constraints (5 Schritte)',
    formula: '1. Engpass identifizieren → 2. Engpass ausschöpfen\n3. Alles andere unterordnen → 4. Engpass erweitern\n5. Von vorn beginnen (neuer Engpass?)',
    note: '„Eine am Engpass verlorene Stunde ist für das ganze System verloren; eine am Nicht-Engpass gewonnene Stunde ist eine Illusion.“ (Goldratt)'
  },

  // Kap 3b: Warteschlangen
  {
    id: 'cs-queue-1',
    topic: 'queue',
    videoId: 'vid-queue',
    title: 'M/M/1-Kennzahlen (System & Schlange)',
    formula: 'ρ = λ / μ  (< 1)   ·   S = 1 / μ\nLS = ρ / (1−ρ)     ·   WS = ρ / (λ·(1−ρ)) = LS / λ\nLQ = ρ² / (1−ρ)    ·   WQ = ρ² / (λ·(1−ρ)) = LQ / λ',
    note: 'Merke: LS − LQ = ρ (mittlere Zahl im Server) und WS − WQ = 1/μ = S. Alle Formeln setzen ρ < 1 voraus!'
  },
  {
    id: 'cs-queue-2',
    topic: 'queue',
    videoId: 'vid-queue',
    title: 'Zustandswahrscheinlichkeiten (M/M/1)',
    formula: 'System:      P₀ = 1 − ρ   ·   Pₙ = ρⁿ·(1 − ρ)\nSchlange:    P₀ = 1 − ρ²  ·   Pₙ = ρⁿ⁺¹·(1 − ρ)\nServer:      P₀ = 1 − ρ   ·   P₁ = ρ',
    note: 'P₀ im System ist die Wahrscheinlichkeit, dass niemand da ist (Leerlauf). Bei der Warteschlange gilt P₀ = 1 − ρ², weil bei 0 ODER 1 Kunden im System niemand wartet.'
  },
  {
    id: 'cs-queue-3',
    topic: 'queue',
    videoId: 'vid-queue',
    title: 'VUT-Gleichung & Rekursion im Netz',
    formula: 'VUT: WQ ≈ ((c_A² + c_S²)/2) · (ρ/(1−ρ)) · S\nAufteilung: λ_i = p_i·λ  ·  Zusammenführung: λ = λ₁ + λ₂\nRekursion (Nacharbeit mit p):  λ* = λ / (1 − p)',
    note: 'Wartezeit hat 3 Hebel: Variabilität (V), Auslastung (U) und Abfertigungszeit (T). Bei M/M/1 sind c_A = c_S = 1, also V = 1.'
  },

  // Kap 4: Qualitätsmanagement
  {
    id: 'cs-qual-1',
    topic: 'quality',
    videoId: 'vid-quality',
    title: 'Six Sigma, 1,5-σ-Shift & DMAIC',
    formula: '3 σ zentriert = 2.700 DPMO\n6 σ zentriert ≈ 0,002 DPMO  →  mit 1,5-σ-Shift = 3,4 DPMO\nDMAIC: Define · Measure · Analyze · Improve · Control',
    note: 'Die berühmten 3,4 Fehler pro Million (DPMO) entstehen, weil der Mittelwert langfristig bis zu 1,5 σ driften darf (4,5 σ Restabstand).'
  },
  {
    id: 'cs-qual-2',
    topic: 'quality',
    videoId: 'vid-quality',
    title: 'Die 4 Regelkarten (stetig vs. diskret)',
    formula: 'Stetig:  x̄-Karte: x̿ ± A₂·R̄   (Mittelwert)\n         R-Karte: D₄·R̄ / D₃·R̄ (Streuung)\nDiskret: p-Karte: p̄ ± Z·σ_p̄   (Anteil defekter Einheiten)\n         c-Karte: c̄ ± Z·√c̄    (Anzahl einzelner Fehler)',
    note: 'Für stetige Maße immer x̄- UND R-Karte zusammen prüfen! Bei diskreten Daten: Binomial → p-Karte, Poisson → c-Karte (UE ≥ 0).'
  },
  {
    id: 'cs-qual-3',
    topic: 'quality',
    videoId: 'vid-quality',
    title: 'Prozesspotential Cp & Fähigkeit Cpk',
    formula: 'Cp  = (OTG − UTG) / (6σ)\nCpk = min[ (OTG − x̿)/(3σ) ; (x̿ − UTG)/(3σ) ]\nFähig: Cpk ≥ 1  (Praxis oft ≥ 1,33)',
    note: 'Cp ignoriert die Lage des Mittelwerts x̿! Ein Prozess kann Cp ≥ 1 haben (schmale Streuung), aber wegen falscher Zentrierung trotzdem Cpk < 1 sein.'
  },

  // Kap 5: Bestandsmanagement
  {
    id: 'cs-inv-1',
    topic: 'inventory',
    videoId: 'vid-inventory',
    title: 'EOQ (Andler) & Endliche Produktionsrate',
    formula: 'Z(x) = c·μ + K·(μ/x) + h·(x/2)   →   x* = √(2·K·μ / h)\nEndliche Rate ψ: x* = √( 2·K·μ / (h·(1 − μ/ψ)) )\nBestellpunkt (LT ≤ T): s = μ·LT   (sonst s = μ·LT − n·x*)',
    note: 'Im EOQ-Optimum sind fixe Bestellkosten und Lagerhaltungskosten exakt gleich groß! Einheiten (Jahr/Woche) immer konsistent halten.'
  },
  {
    id: 'cs-inv-2',
    topic: 'inventory',
    videoId: 'vid-inventory',
    title: 'Sicherheitsbestand & Servicegrade',
    formula: 's = μ_LT + z · σ_LT   mit  μ_LT = μ·LT,  σ_LT = σ·√LT\nUnsichere Lieferzeit: σ_LT = √(LT·σ² + μ²·σ_L²)\nα = P(Y_LT ≤ s) = Φ(z)   ·   β = 1 − E[F]/x',
    note: 'α-Servicegrad ist ereignisorientiert (unabhängig von x), β-Servicegrad ist mengenorientiert (Fill Rate, abhängig von x und Verlustfunktion L(z)).'
  },
  {
    id: 'cs-inv-3',
    topic: 'inventory',
    videoId: 'vid-inventory',
    title: 'Newsvendor-Modell & Risk-Pooling',
    formula: 'c_o = c − v (Überbestand)  ·  c_u = r − c (Unterbestand)\nCR = c_u / (c_u + c_o)   ·   S* = μ + z·σ  mit Φ(z) = CR\nRisk-Pooling: σ_ges = √(σ₁² + σ₂²) < σ₁ + σ₂',
    note: 'Ist c_u > c_o (hohe Marge), liegt CR > 0,5 und S* über dem Erwartungswert μ. Zusammenlegen unabhängiger Lager senkt σ und Sicherheitsbestand.'
  },

  // Kap 6: Produktionsplanung
  {
    id: 'cs-pps-1',
    topic: 'prodplan',
    videoId: 'vid-prodplan',
    title: 'Magisches Viereck & MRP-II-Abfolge',
    formula: '4 Ziele: Kapazitätsauslastung · Kapitalbindung\n         Durchlaufzeit · Termintreue/Lieferbereitschaft\nAblauf:  Primärbedarf → Aggregiert → MPS → RCCP → MRP',
    note: 'Mehr Auslastung verlängert die Durchlaufzeit; weniger Lager senkt die Lieferbereitschaft. Die 5 Planungsstufen verfeinern von grob nach fein.'
  },
  {
    id: 'cs-pps-2',
    topic: 'prodplan',
    videoId: 'vid-prodplan',
    title: 'Aggregierte Strategien: Chase, Level, LP',
    formula: 'PK = Produktionszeit je Einheit / Arbeitszeit je MA\nChase: Kapazität folgt Bedarf (0 Lager, hohe H/F-Kosten)\nLevel: W = max_t( K_t / (t · Output_MA) ) (hohes Lager)\nLP:    Min Z = Σ(c_W·W + c_H·H + c_F·F + c_S·S + c_I·I)',
    note: 'Das lineare Programm (LP) wählt den kostenminimalen Mix aus Personal, Anpassung, Vorproduktion auf Lager und Fremdvergabe.'
  },
  {
    id: 'cs-pps-3',
    topic: 'prodplan',
    videoId: 'vid-prodplan',
    title: 'MPS-Disaggregation & RCCP-Regelkreis',
    formula: 'Produktion(MPS) = Primärbedarf + Endbestand − Anfangsbestand\nRCCP-Bedarf = Produktionsmenge × Kapazitätsfaktor je Ressource\nSaldo = Kapazitätsangebot − Kapazitätsbedarf',
    note: 'RCCP prüft nur die Machbarkeit — entscheidet aber nicht! Bei negativem Saldo (Engpass) geht die Rückmeldung zurück ans MPS (z. B. Vorziehen oder Fremdvergabe).'
  },
  // 8 vertiefende Klausur-Spickzettel (1 pro Kapitel → insgesamt 32!)
  {
    id: 'cs-intro-4',
    topic: 'intro',
    videoId: 'vid-intro',
    title: 'Transformationsmodell & Organisation',
    formula: 'Inputs (transformierend & zu transformierend) → Prozess → Outputs\nStrukturen: Funktional · Divisional · Matrix · Wertstrom (E2E)',
    note: 'Funktional = Skaleneffekte/Silos · Divisional = Marktnähe/Redundanz · Matrix = doppelte Berichtslinie · Wertstrom = kundenzentriert/kurze DLZ.'
  },
  {
    id: 'cs-kausal-4',
    topic: 'forecast_kausal',
    videoId: 'vid-kausal',
    title: 'Regressions-Umkehrrechnung & Grenzen',
    formula: 'y = a + b·x   ⇒   x = (y − a) / b\nMSE-Vergleich: immer im rücktransformierten Originalraum!',
    note: 'Häufige Tutoriums-/Klausurfrage: Gegebene Kapazität y nach maximaler Stückzahl x auflösen. Extrapolation weit außerhalb der Daten ist fehleranfällig.'
  },
  {
    id: 'cs-ts-4',
    topic: 'forecast_ts',
    videoId: 'vid-ts',
    title: 'Holt-Winters-Initialisierung & Trend-Bias',
    formula: 'b_init = (μ_N − μ_1) / ((N − 1)·P)\na_init = μ_1 − ((P + 1) / 2)·b_init\nPositiver Trend → SES unterschätzt · Negativer Trend → SES überschätzt',
    note: 'Alternativform SES: ŷ_{t,t+1} = ŷ_{t−1,t} + α·(y_t − ŷ_{t−1,t}). Bei fallendem Trend liegt der gleitende Durchschnitt / SES systematisch zu hoch!'
  },
  {
    id: 'cs-proc-4',
    topic: 'process',
    videoId: 'vid-process',
    title: 'Verfügbarkeit, Ausschuss & Break-Even',
    formula: 'Eff. Belegungszeit = Belegungszeit / Verfügbarkeit\nBruttomenge bei Ausschuss = Gutmenge / Gutanteil\nBreak-Even: x_BE = Fixkosten / (Preis − var. Stückkosten)',
    note: 'Bei mehrstufigem Prozess multiplizieren sich die Gutanteile: Q_ges = Q₁·Q₂·Q₃. Der Puffer platzt nach n = Puffer / (Zykluszeit − Taktzeit) Aufträgen.'
  },
  {
    id: 'cs-queue-4',
    topic: 'queue',
    videoId: 'vid-queue',
    title: 'Kumulierte M/M/1-Wahrscheinlichkeiten & Kosten',
    formula: 'P(N ≥ k) = 1 − (P₀ + P₁ + … + P_{k−1}) = ρ^k\nWartekosten/Tag = LS · Kostensatz/Std. · Stunden/Tag',
    note: 'Klausur-Shortcut: Im M/M/1-System gilt P(N ≥ k) = ρ^k (z. B. P(N ≥ 2) = 1 − P₀ − P₁ = ρ²). Immer zuerst alle Raten auf dieselbe Zeiteinheit bringen!'
  },
  {
    id: 'cs-qual-4',
    topic: 'quality',
    videoId: 'vid-quality',
    title: 'p-Karte, DPMO & Q7 im DMAIC',
    formula: 'p-Karte: σ_p̄ = √(p̄·(1−p̄)/n),  UE = max(0, p̄ − Z·σ_p̄)\nDPMO = Fehler / (Einheiten × Möglichkeiten) × 10⁶\nDMAIC-Q7: Measure (1,2,6) · Analyze (3,4,5) · Control (7)',
    note: 'Regelkarten-Grenzen dürfen nie negativ sein (UE ≥ 0). Auch Punkte nahe OE/UE oder Sprünge (Fälle 3–5) erfordern Ursachenanalyse!'
  },
  {
    id: 'cs-inv-4',
    topic: 'inventory',
    videoId: 'vid-inventory',
    title: 'Periodisches BM, Interpolation & Newsvendor-Gewinn',
    formula: 'Periodisch (LT): ip_t = i_t + o_t   ·   x_t = S − ip_t\nInterpolation: z = z₁ + (z₂−z₁)·(CR−F₁)/(F₂−F₁)\nZ(S*) = (c_u + c_o)·φ(z)·σ   ·   Π(S*) = (r − c)·μ − Z(S*)',
    note: 'FAQ-Pflicht: Steht CR nicht exakt in der z-Tabelle, linear interpolieren! Beim β-Servicegrad erst L(z) = (1−β)·x / σ_LT berechnen.'
  },
  {
    id: 'cs-pps-4',
    topic: 'prodplan',
    videoId: 'vid-prodplan',
    title: 'Nettobedarf, LP-Bilanzen & Größter Rest',
    formula: 'Nettobedarf = Primärbedarf − Anfangsbestand + Zielbestand\nLP: W_t = W_{t−1}+H_t−F_t · X_t ≤ W_t/PK · I_{t+1} = I_t+X_t+S_t−Y_t\nMPS-Wochen: abrunden, Rest an größte Nachkommastellen',
    note: 'In der aggregierten Planung Personal W_t nicht auf ganze Personen runden (Vollzeitäquivalente). Erst in der Einsatzplanung wird ganzzahlig geplant.'
  }
];

window.OM_QUESTIONS = [
  /* ========================================================================
     KAPITEL 1: EINFÜHRUNG & STRATEGIE (20 Fragen: intro-1 .. intro-20)
     ======================================================================== */
  {
    id: 'intro-1',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Bei MünsterRad sollst du den Kernbereich „Operations Management“ einem neuen Werkstudenten erklären.',
    question: 'Womit beschäftigt sich Operations Management laut Definition nach Slack et al.?',
    options: [
      'Mit dem Management der Prozesse, die Produkte und Dienstleistungen hervorbringen und liefern',
      'Ausschließlich mit der Finanzbuchhaltung und Kapitalbeschaffung in Industriebetrieben',
      'Nur mit dem Einkauf von Rohstoffen ohne Bezug zu Kunden oder Services',
      'Ausschließlich mit der Entwicklung von Werbekampagnen für neue Produkte'
    ],
    correct: 0,
    explanation: 'Operations Management gestaltet, verwaltet und verbessert die Prozesse, die Produkte und Dienstleistungen hervorbringen und liefern, um Mehrwert zu schaffen.'
  },
  {
    id: 'intro-2',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'In der Montage von MünsterRad arbeiten 8 Mitarbeitende insgesamt 300 Stunden pro Woche.',
    question: 'In Woche 1 entstehen 120 Räder, in Woche 2 sind es 135 Räder bei gleichen 300 Stunden. Um wie viel Prozent stieg die Arbeitsproduktivität?',
    type: 'slider',
    min: 0,
    max: 30,
    step: 0.5,
    start: 10,
    answer: 12.5,
    tolerance: 0.5,
    unit: ' %',
    explanation: 'Woche 1: 120 / 300 = 0,40 Räder/h. Woche 2: 135 / 300 = 0,45 Räder/h. Der Anstieg beträgt (0,45 − 0,40) / 0,40 = +12,5 %.'
  },
  {
    id: 'intro-3',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Die Reparaturwerkstatt von MünsterRad nimmt im Schnitt 20 Räder pro Tag an. Jedes Rad bleibt durchschnittlich 3 Tage in der Werkstatt.',
    question: 'Wie viele Räder befinden sich laut Little’s Law (I = R × T) durchschnittlich in der Werkstatt?',
    type: 'slider',
    min: 10,
    max: 100,
    step: 5,
    start: 40,
    answer: 60,
    tolerance: 0,
    unit: ' Räder',
    explanation: 'Nach Little’s Law gilt Bestand I = Durchsatz R × Durchlaufzeit T = 20 Räder/Tag × 3 Tage = 60 Räder.'
  },
  {
    id: 'intro-4',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad will seine sechs Leistungsziele klar kommunizieren.',
    question: 'Ordne die vier Leistungsziele ihrer prägnanten Bedeutung zu.',
    type: 'match',
    pairs: [
      ['Qualität', 'Dinge richtig machen'],
      ['Geschwindigkeit', 'Dinge schnell machen'],
      ['Zuverlässigkeit', 'Dinge pünktlich machen'],
      ['Flexibilität', 'Dinge ändern können']
    ],
    explanation: 'Diese Kurzformeln nach Slack et al. machen sofort klar, wie sich die Leistungsziele unterscheiden (ergänzt um Kosten und Nachhaltigkeit).'
  },
  {
    id: 'intro-5',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Du vergleichst die 4 V der Operations für die MünsterRad-Werkstatt vs. die Serienfertigung des Lastenrads „Lasto“.',
    question: 'Ordne die vier V-Dimensionen ihrer Bedeutung zu.',
    type: 'match',
    pairs: [
      ['Volume', 'Ausbringungsmenge & Wiederholbarkeit'],
      ['Variety', 'Produkt- und Variantenvielfalt'],
      ['Variation', 'Schwankung der Nachfrage im Zeitverlauf'],
      ['Visibility', 'Sichtbarkeit des Prozesses für den Kunden']
    ],
    explanation: 'Die 4 V erklären, warum eine Reparaturwerkstatt (geringes Volume, hohe Variety/Visibility) völlig anders gesteuert wird als eine Serienfertigung.'
  },
  {
    id: 'intro-6',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Die Blockade der „Ever Given“ im Suezkanal (2021) und die Sperrung der Straße von Hormus (2026) sorgten weltweit für Schlagzeilen.',
    question: 'Welche zentrale Erkenntnis zeigen solche Ereignisse für das Operations Management?',
    options: [
      'Globale Wertschöpfungsnetzwerke sind hochgradig verwundbar – Resilienz ist neben Effizienz entscheidend',
      'Lagerbestände sind grundsätzlich überflüssig, da Seewege immer pünktlich bleiben',
      'Operations Management betrifft nur die interne Fertigung, nicht Lieferketten',
      'Kostenminimierung löst geopolitische Lieferengpässe automatisch'
    ],
    correct: 0,
    explanation: 'Schon eine einwöchige Blockade eines Nadelöhrs legt globale Lieferketten lahm. Leitziele haben sich daher über Effizienz hinaus zu Resilienz und Nachhaltigkeit erweitert.'
  },
  {
    id: 'intro-7',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Im Unternehmen stehen drei Entscheidungen an: (1) Zweites Werk im Münsterland bauen, (2) Saisonkräfte für das Frühjahr planen, (3) Montagereihenfolge für morgen festlegen.',
    question: 'Bringe die drei Planungshorizonte von der längsten (strategisch) zur kürzesten (operativ) Frist in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Strategisch (2–5 Jahre): Zweites Werk & Make-or-Buy',
      'Taktisch (3–18 Monate): Saisonprogramm & Rahmenverträge',
      'Operativ (1 Tag – 1 Woche): Montagereihenfolge & Tagessteuerung'
    ],
    explanation: 'Hierarchische Planung: Übergeordnete strategische Entscheidungen setzen den Rahmen; je kürzer der Horizont, desto detaillierter die Planung, aber kleiner der Spielraum.'
  },
  {
    id: 'intro-8',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Du vergleichst physische Produktion mit reinen Dienstleistungen (z. B. Fahrradbau vs. Fahrradverleih).',
    question: 'Welches Merkmal ist typisch für Dienstleistungen im Unterschied zur Sachgüterproduktion?',
    options: [
      'Produktion und Konsum finden gleichzeitig statt und die Leistung ist nicht lagerfähig',
      'Eigentum wird stets dauerhaft übertragen und kann weiterverkauft werden',
      'Der Kunde hat grundsätzlich keinen direkten Kontakt zum Prozess',
      'Die Leistung entsteht immer lange vor dem Konsum auf Vorrat'
    ],
    correct: 0,
    explanation: 'Dienstleistungen sind immateriell, nicht lagerfähig und entstehen meist zeitgleich mit dem Konsum im direkten Kundenkontakt.'
  },
  {
    id: 'intro-9',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Ergänze die Grundformel für die Produktivität eines Operations-Systems.',
    question: 'Welcher Ausdruck gehört in die Lücke?',
    type: 'code_fill',
    codeBefore: 'Produktivität = ',
    codeAfter: ' / Input',
    options: ['Output', 'Bestand', 'Varianz', 'Taktzeit'],
    correct: 0,
    explanation: 'Produktivität misst stets das Verhältnis von Output (erzeugte Leistung) zu Input (eingesetzte Ressourcen).'
  },
  {
    id: 'intro-10',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad fertigt 200 identische Lastenräder „Lasto“, daneben ein Einzelstück mit Sonderrahmen und kauft Schrauben von einem Großzulieferer.',
    question: 'Welche Zuordnung der Produktionsarten nach Wiederholungsgrad stimmt exakt?',
    options: [
      'Sonderrahmen = Einzelfertigung · 200 Lasto = Serienfertigung · Schrauben = Massenfertigung',
      'Sonderrahmen = Serienfertigung · 200 Lasto = Massenfertigung · Schrauben = Einzelfertigung',
      'Alle drei Beispiele sind Formen der Einzelfertigung',
      '200 Lasto = Massenfertigung · Sonderrahmen = Projektfertigung · Schrauben = Serienfertigung'
    ],
    correct: 0,
    explanation: 'Einzelfertigung baut kundenspezifische Unikate, Serienfertigung begrenzte Lose identischer Produkte und Massenfertigung große Mengen standardisierter Teile.'
  },
  {
    id: 'intro-11',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad wächst und diskutiert Organisationsstrukturen für Operations.',
    question: 'Was ist der typische Nachteil einer rein funktionalen Organisation (Operations als eigene Säule neben Marketing und Finanzen)?',
    options: [
      'Geringe Flexibilität und Silodenken zwischen den Funktionsbereichen',
      'Doppelte Berichtslinien an zwei Vorgesetzte gleichzeitig',
      'Fehlende Skaleneffekte durch doppelte Abteilungen in jeder Region',
      'Zu viele neue End-to-End-Rollen entlang einzelner Kundenwertströme'
    ],
    correct: 0,
    explanation: 'Funktionale Strukturen schaffen klare Zuständigkeiten und Skaleneffekte, neigen aber zu Silos und geringerer Flexibilität.'
  },
  {
    id: 'intro-12',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Ein Konzern führt eine Matrixorganisation ein, bei der Werkleiter sowohl an den COO als auch an eine Business Unit berichten.',
    question: 'Welches Risiko entsteht typischerweise in einer Matrixorganisation?',
    options: [
      'Komplexe Entscheidungsprozesse durch doppelte Berichtslinien',
      'Kompletter Verlust jeglicher Standardisierung im Unternehmen',
      'Unmöglichkeit, Ressourcen zwischen Bereichen zu teilen',
      'Wegfall jeder Abstimmung zwischen Produktion und Vertrieb'
    ],
    correct: 0,
    explanation: 'Die Matrix balanciert Standardisierung und Flexibilität, erzeugt aber durch doppelte Berichtslinien Abstimmungs- und Entscheidungskomplexität.'
  },
  {
    id: 'intro-13',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'In der Vorlesung wird das Wartungs- und Logistiksystem F-35 ALIS von Lockheed Martin als Warnbeispiel genannt.',
    question: 'Welche zentrale Lehre liefert der Fall F-35 ALIS für die Digitalisierung im OM?',
    options: [
      'Schlechte Datenqualität und Fehlalarme können Systeme unbrauchbar machen – menschliche Urteilskraft bleibt unverzichtbar',
      'Digitale Systeme sollten immer ohne menschliche Kontrolle vollständig autonom entscheiden',
      'Digitalisierung senkt Investitions- und Lebenszykluskosten garantiert auf null',
      'Cyberrisiken spielen bei industriellen Logistiksystemen keine Rolle'
    ],
    correct: 0,
    explanation: 'ALIS meldete wegen fehlerhafter Teileakten flugfähige Maschinen als defekt und verursachte enorme Lebenszykluskosten – gute Daten und menschliche Kompetenz sind entscheidend.'
  },
  {
    id: 'intro-14',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad vergleicht vier konkrete Digitalisierungshebel im Betrieb.',
    question: 'Tippe in der Tabelle die Zelle an, die den erwarteten Effekt von „Sensoren in Flotten-E-Bikes“ am besten beschreibt.',
    type: 'table_tap',
    headers: ['Hebel', 'Anwendung', 'Erwarteter Effekt'],
    rows: [
      ['Transparenz', 'ERP & Barcode-Scan', 'Fehlteile früh erkennen'],
      ['Qualität', 'Sensoren in E-Bikes', 'Weniger Ausfälle (Wartung)'],
      ['Effizienz', 'Online-Terminbuchung', 'Weniger Wartezeit']
    ],
    targetCells: ['1-2'],
    explanation: 'Sensoren für Akku und Bremsen ermöglichen vorausschauende Wartung (Predictive Maintenance) und reduzieren ungeplante Ausfälle beim Lieferdienst.'
  },
  {
    id: 'intro-15',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Bei einem Trade-off wie „Variantenvielfalt vs. niedrige Stückkosten“ fragt die Geschäftsführung nach Auswegen.',
    question: 'Wie kann ein Unternehmen einen bestehenden Trade-off im OM entschärfen?',
    options: [
      'Durch Lean-Methoden und Digitalisierung die gesamte Effizienzgrenze nach außen verschieben',
      'Einfach alle sechs Leistungsziele gleichzeitig auf 100 % setzen',
      'Auf jegliche Priorisierung nach Marktanforderung verzichten',
      'Die Kundenanforderungen ignorieren und nur noch ein Produkt anbieten'
    ],
    correct: 0,
    explanation: 'Unternehmen können sich entweder bewusst auf der Effizienzgrenze positionieren oder die Grenze durch Prozessinnovationen (Lean, Digitalisierung) verschieben.'
  },
  {
    id: 'intro-16',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Betrachte das Leistungsziel „Nachhaltigkeit“ mit dem Hinweis „TBL“.',
    question: 'Wofür steht TBL im Kontext nachhaltiger Operations?',
    options: [
      'Triple Bottom Line (ökonomische, ökologische und soziale Wirkung)',
      'Total Batch Limit (maximale Losgröße pro Werk)',
      'Time Between Logistics (Transportpause zwischen Werken)',
      'Technical Bottleneck Level (Auslastung am Engpass)'
    ],
    correct: 0,
    explanation: 'Die Triple Bottom Line nach Elkington ergänzt den ökonomischen Erfolg um ökologische und soziale Verantwortung.'
  },
  {
    id: 'intro-17',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad betreut die komplette Fahrradflotte eines städtischen Lieferdienstes.',
    question: 'Zu welcher Dienstleistungsart zählt diese Leistung nach Abnehmerbezug?',
    options: [
      'Unternehmensnahe Dienstleistung',
      'Öffentliche Dienstleistung',
      'Rein konsumorientierte Dienstleistung',
      'Massenfertigung'
    ],
    correct: 0,
    explanation: 'Leistungen für andere Unternehmen (B2B, wie Flottenbetreuung, Logistik oder IT-Service) heißen unternehmensnahe Dienstleistungen.'
  },
  {
    id: 'intro-18',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Blitz-Check zur Mehrfaktorproduktivität.',
    question: 'Mehrfaktorproduktivität kombiniert mehrere Inputs (z. B. Arbeit, Material, Energie), indem sie in Geldeinheiten bewertet werden.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Weil sich Stunden, Kilogramm und Kilowattstunden nicht direkt addieren lassen, werden bei der Mehrfaktorproduktivität alle Inputs monetär bewertet.'
  },
  {
    id: 'intro-19',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Blitz-Check zu den 4 V der Operations.',
    question: 'Ein Betrieb mit sehr hoher Variety (Variantenvielfalt) und hoher Visibility (Kundensichtbarkeit) erzielt typischerweise die niedrigsten Stückkosten.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Hohe Variety und Visibility erfordern flexible Ressourcen, Kontaktkompetenz und geringe Standardisierung – das führt zu höheren Stückkosten.'
  },
  {
    id: 'intro-20',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Blitz-Check zur hierarchischen Planung im OM.',
    question: 'Je kürzer der Planungshorizont (von strategisch zu operativ), desto höher ist die Planungssicherheit, aber desto kleiner bleibt der Gestaltungsspielraum.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Operativ sind Daten viel genauer bekannt, aber Werke, Maschinen und Verträge sind bereits durch strategische und taktische Entscheidungen vorgegeben.'
  },

  /* ========================================================================
     KAPITEL 2: PROGNOSE & REGRESSION (20 Fragen: kausal-1 .. kausal-20)
     ======================================================================== */
  {
    id: 'kausal-1',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Ein IT-Dienstleister will aus der Anzahl installierter Server die benötigte Service-Nachfrage in Personenjahren ableiten.',
    question: 'Welcher Prognoseklasse gehört dieses Vorgehen an?',
    options: [
      'Kausalprognose (Regressionsanalyse)',
      'Reine Zeitreihenprognose',
      'Delphi-Methode',
      'Einfache exponentielle Glättung'
    ],
    correct: 0,
    explanation: 'Bei der Kausalprognose wird eine Ursache-Wirkungs-Funktion zwischen einer bekannten unabhängigen Größe (x = Server) und der Nachfrage (y) geschätzt.'
  },
  {
    id: 'kausal-2',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Ein Unternehmen plant den Einstieg in eine komplett neue Antriebstechnologie ohne historische Absatzdaten.',
    question: 'Wann sind qualitative Prognoseverfahren besonders sinnvoll?',
    options: [
      'Wenn keine geeigneten Vergangenheitsdaten vorliegen oder quantitative Prognosen wegen Sondereffekten angepasst werden',
      'Immer dann, wenn tausende wöchentliche Kassendaten eines Standardprodukts vorliegen',
      'Ausschließlich für kurzfristige Bestellungen von Schrauben und Normteilen',
      'Nur wenn der MSE bereits gleich null ist'
    ],
    correct: 0,
    explanation: 'Qualitative Verfahren helfen bei Neuprodukten ohne Historie – oder um quantitative Modelle um einmalige Effekte (z. B. Promotion) zu korrigieren.'
  },
  {
    id: 'kausal-3',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Vergleiche die vier qualitativen Prognoseverfahren aus der Vorlesung.',
    question: 'Ordne jedes qualitative Verfahren seinem typischen Merkmal zu.',
    type: 'match',
    pairs: [
      ['Delphi-Methode', 'Mehrstufig & anonym bis zum Expertenkonsens'],
      ['Vertriebsschätzung', 'Nah am Kunden, aber Risiko von Anreizverzerrung'],
      ['Expertenbefragung', 'Führungskräfte beraten gemeinsam; Einzelne können dominieren'],
      ['Kundenbefragung', 'Direkte Befragung, aber teuer & unklare Rücklaufquote']
    ],
    explanation: 'Gerade die Anonymität der Delphi-Methode verhindert, dass einzelne dominante Stimmen wie bei der offenen Expertenbefragung die Gruppe überstimmen.'
  },
  {
    id: 'kausal-4',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Bei der linearen Regression ŷ(x) = a + b·x werden die Parameter a und b rechnerisch optimiert.',
    question: 'Welche Zielgröße wird durch die Formeln für a und b exakt minimiert?',
    options: [
      'Die mittlere quadratische Abweichung (MSE)',
      'Die Summe der positiven Fehler ohne Betrag',
      'Der maximale einzelne prozentuale Fehler',
      'Die Anzahl der Datenpunkte N'
    ],
    correct: 0,
    explanation: 'Die notwendigen Bedingungen (erste Ableitungen gleich null) minimieren den Mean Squared Error MSE(a, b) = 1/N · Σ(a + b·xₙ − yₙ)².'
  },
  {
    id: 'kausal-5',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Im Server-Beispiel aus der Vorlesung lautet die geschätzte Regressionsgerade ŷ(x) = 3,89 + 0,0065 · x.',
    question: 'Wie hoch ist die prognostizierte Servicenachfrage bei x = 1.000 installierten Servern?',
    type: 'slider',
    min: 4,
    max: 16,
    step: 0.1,
    start: 8,
    answer: 10.4,
    tolerance: 0.2,
    unit: ' PJ',
    explanation: 'Eingesetzt ergibt sich ŷ(1.000) = 3,89 + 0,0065 · 1.000 = 3,89 + 6,50 = 10,39 ≈ 10,4 Personenjahre.'
  },
  {
    id: 'kausal-6',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du willst nicht-lineare Zusammenhänge per Linearisierung schätzen (Formelsammlung).',
    question: 'Ordne jede nicht-lineare Funktion ihrer richtigen Linearisierung zu.',
    type: 'match',
    pairs: [
      ['Potenz: y = a·xᵇ', 'ỹ = ln(y), x̃ = ln(x), ã = ln(a)'],
      ['Exponential: y = a·eᵇˣ', 'ỹ = ln(y), ã = ln(a) (x bleibt)'],
      ['Logarithmisch: y = a + b·ln(x)', 'x̃ = ln(x) (y bleibt)'],
      ['Hyperbolisch: y = a + b/x', 'x̃ = 1/x (y bleibt)']
    ],
    explanation: 'Nur bei Potenz und Exponentialfunktion wird y logarithmiert (und ã = ln(a) muss am Ende via a = e^ã rücktransformiert werden!).'
  },
  {
    id: 'kausal-7',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du möchtest eine Exponentialfunktion y = a · e^(b·x) mit linearer Regression schätzen.',
    question: 'Bringe die Schritte der Linearisierung in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Ursprungsdaten transformieren: ỹₙ = ln(yₙ)',
      'Lineare Regression für ỹ = ã + b·x durchführen',
      'Parameter rücktransformieren: a = e^ã',
      'Prognose mit ŷ(x) = a·e^(b·x) berechnen und MSE im Originalraum prüfen'
    ],
    explanation: 'Wichtig: Zum Leistungsvergleich verschiedener Modelle (linear vs. log vs. exp) berechnet man den MSE immer auf den rücktransformierten Originalwerten y!'
  },
  {
    id: 'kausal-8',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du hast eine Exponentialfunktion linearisiert und ã = 1,354 sowie b = 0,00109 erhalten.',
    question: 'Wie berechnest du den ursprünglichen Parameter a für ŷ(x) = a · e^(b·x)?',
    type: 'code_fill',
    codeBefore: 'a = ',
    codeAfter: '  (≈ 3,87)',
    options: ['e^(1,354)', 'ln(1,354)', '1 / 1,354', '1,354²'],
    correct: 0,
    explanation: 'Da ã = ln(a) transformiert wurde, liefert die Umkehrfunktion a = e^ã = e^(1,354) ≈ 3,87.'
  },
  {
    id: 'kausal-9',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Für eine hyperbolische Nachfragefunktion y = a + b/x willst du die Daten linearisieren.',
    question: 'Welche Transformation machst du aus der Formelsammlung?',
    type: 'code_fill',
    codeBefore: 'Lineare Form: y = a + b·x̃  mit  x̃ = ',
    codeAfter: '',
    options: ['1 / x', 'ln(x)', 'e^x', 'x²'],
    correct: 0,
    explanation: 'Bei der hyperbolischen Funktion y = a + b/x ersetzt man 1/x durch x̃. Die Zielgröße y bleibt unverändert.'
  },
  {
    id: 'kausal-10',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Eine Prognose hat für 3 Datenpunkte die Residuen ε₁ = +2, ε₂ = −2 und ε₃ = +4.',
    question: 'Wie groß ist der Mean Squared Error (MSE) dieser 3 Datenpunkte?',
    type: 'slider',
    min: 0,
    max: 16,
    step: 0.5,
    start: 4,
    answer: 8,
    tolerance: 0.2,
    unit: '',
    explanation: 'MSE = (2² + (−2)² + 4²) / 3 = (4 + 4 + 16) / 3 = 24 / 3 = 8.'
  },
  {
    id: 'kausal-11',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du vergleichst eine lineare, logarithmische und exponentielle Kausalprognose anhand ihrer MSE-Werte.',
    question: 'Tippe in der Tabelle die Zelle mit dem besten (niedrigsten) MSE an.',
    type: 'table_tap',
    headers: ['Modell', 'MSE (Originalraum)', 'Urteil'],
    rows: [
      ['Linear', '0,62', 'Mittel'],
      ['Logarithmisch', '0,14', 'Prüfen'],
      ['Exponential', '1,85', 'Schwach']
    ],
    targetCells: ['1-1'],
    explanation: 'Der kleinste MSE (0,14) zeigt die geringste durchschnittliche quadratische Abweichung im Originalraum – hier passt die logarithmische Funktion am besten.'
  },
  {
    id: 'kausal-12',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'In der Vorlesung werden sieben Anforderungen an eine gute Prognose genannt.',
    question: 'Warum gehört „Dokumentation“ zu den sieben Eigenschaften einer guten Prognose?',
    options: [
      'Damit Prognosefehler nachträglich ausgewertet und das Verfahren verbessert werden können',
      'Nur um gesetzliche Steuerprüfungen zu bestehen',
      'Weil schriftliche Prognosen automatisch keinen Fehler mehr haben',
      'Damit niemand im Unternehmen die Methode verstehen muss'
    ],
    correct: 0,
    explanation: 'Nur wenn Prognosen schriftlich festgehalten werden, lassen sich im Nachgang echte Abweichungen messen und Modelle systematisch verbessern.'
  },
  {
    id: 'kausal-13',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Was unterscheidet eine einfache von einer multiplen Regressionsanalyse?',
    question: 'Wähle die präzise Abgrenzung.',
    options: [
      'Einfach nutzt eine unabhängige Variable x; multipel nutzt mehrere unabhängige Variablen x₁, …, xₙ',
      'Einfach nutzt nur 2 Datenpunkte; multipel nutzt mindestens 100 Datenpunkte',
      'Einfach ist immer linear; multipel ist immer qualitativ',
      'Einfach minimiert den MAD; multipel minimiert den MAPE'
    ],
    correct: 0,
    explanation: 'Einfache Regression modelliert y = f(x), multiple Regression berücksichtigt mehrere Einflussgrößen gleichzeitig: y = f(x₁, …, xₙ).'
  },
  {
    id: 'kausal-14',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'In der Fallstudie Warsteiner schwankt der Bierabsatz stark mit Wetter, Feiertagen und Handelsaktionen.',
    question: 'Warum reichte bei Warsteiner ein simples reines Zeitreihenmodell nicht aus?',
    options: [
      'Weil externe Treiber wie Wetter, Promotionen und Saisonalität die Nachfrage kausal beeinflussen',
      'Weil Bier das ganze Jahr über exakt konstant nachgefragt wird',
      'Weil es bei Warsteiner keinerlei historische Verkaufsdaten gab',
      'Weil Zeitreihenmodelle in Deutschland verboten sind'
    ],
    correct: 0,
    explanation: 'Erst durch Einbezug kausaler Einflussfaktoren (und moderner ML-Modelle) konnte Warsteiner den Prognosefehler (MAPE) deutlich senken.'
  },
  {
    id: 'kausal-15',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Ein Vertriebsteam schätzt die nächste Quartalsnachfrage; gleichzeitig hängen ihre Boni vom Übertreffen der Prognose ab.',
    question: 'Welche typische Schwäche der Vertriebsschätzung droht hier?',
    options: [
      'Systematische Verzerrung durch persönliche Anreize (z. B. bewusst zu niedrige Schätzungen)',
      'Zu hohe Anonymität wie bei der Delphi-Methode',
      'Übermäßige Komplexität durch nicht-lineare Transformationen',
      'Fehlender Kontakt zu aktuellen Kunden'
    ],
    correct: 0,
    explanation: 'Vertriebsmitarbeiter kennen zwar Kunden gut, doch Bonus- oder Zielvorgaben verzerren Schätzungen häufig nach unten (Sandbagging) oder oben.'
  },
  {
    id: 'kausal-16',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du hast 4 Datenpunkte: (1, 3), (2, 5), (3, 7), (4, 9).',
    question: 'Welche Steigung b liefert die lineare Regression ŷ(x) = a + b·x für diese perfekt linearen Daten?',
    type: 'slider',
    min: 0,
    max: 5,
    step: 0.5,
    start: 1,
    answer: 2,
    tolerance: 0,
    unit: '',
    explanation: 'Mit jedem Schritt Δx = +1 steigt y exakt um +2 (ŷ = 1 + 2x). Damit ist b = 2 und der MSE gleich 0.'
  },
  {
    id: 'kausal-17',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Eine lineare Regression ŷ = a + b·x hat im Nenner von a und b den gleichen Ausdruck.',
    question: 'Welcher Ausdruck steht laut Formelsammlung im Nenner von a und b?',
    type: 'code_fill',
    codeBefore: 'Nenner = N·Σxₙ² − ',
    codeAfter: '',
    options: ['(Σxₙ)²', 'Σyₙ²', 'N²', 'Σ(xₙ·yₙ)'],
    correct: 0,
    explanation: 'Im Nenner steht immer N·Σxₙ² − (Σxₙ)². Achtung in der Klausur: Erst summieren und dann quadrieren ist etwas anderes als Σxₙ²!'
  },
  {
    id: 'kausal-18',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Blitz-Check zu nicht-linearen Transformationen.',
    question: 'Bei einer logarithmischen Funktion y = a + b·ln(x) muss der geschätzte Achsenabschnitt a am Ende mit e^a rücktransformiert werden.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Bei y = a + b·ln(x) wird nur x zu x̃ = ln(x) transformiert. Da y unverändert bleibt, sind a und b direkt die endgültigen Parameter.'
  },
  {
    id: 'kausal-19',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Blitz-Check zur Klausur-FAQ (Kapitel 2).',
    question: 'In der OM-Klausur dürfen prognostizierte Mengen grundsätzlich auf zwei Nachkommastellen angegeben werden, sofern nichts anderes verlangt ist.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Laut FAQ-Dokument sind zwei Nachkommastellen der Standard, solange die Aufgabenstellung keine Ganzzahligkeit fordert.'
  },
  {
    id: 'kausal-20',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Blitz-Check zur Delphi-Methode.',
    question: 'Die Delphi-Methode ist besonders schnell und kostengünstig, weil alle Experten sich in einer einzigen kurzen Runde offen abstimmen.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Delphi ist ein mehrstufiger, anonymer Prozess mit Rückkopplung – er erzielt guten Konsens, ist aber vergleichsweise langsam und aufwendig.'
  },

  /* ========================================================================
     KAPITEL 3: ZEITREIHEN & TRACKING (20 Fragen: ts-1 .. ts-20)
     ======================================================================== */
  {
    id: 'ts-1',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Ein Drogeriemarkt prognostiziert Shampoo-Verkäufe mit einem gleitenden Durchschnitt (T = 3). Die letzten drei Monate waren 110, 130 und 120 Flaschen.',
    question: 'Wie lautet die Prognose für den nächsten Monat?',
    type: 'slider',
    min: 100,
    max: 140,
    step: 1,
    start: 115,
    answer: 120,
    tolerance: 0,
    unit: ' Fl.',
    explanation: 'Beim gleitenden Durchschnitt werden die letzten T = 3 Werte gleich gewichtet: (110 + 130 + 120) / 3 = 120 Flaschen.'
  },
  {
    id: 'ts-2',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Du wählst das passende Zeitreihenverfahren je nach Verlauf der historischen Nachfrage.',
    question: 'Ordne jeden Nachfrageverlauf dem passenden Verfahren zu.',
    type: 'match',
    pairs: [
      ['Konstantes Niveau', 'Einfache Exp. Glättung (SES)'],
      ['Linearer Trend', 'Doppelte Exp. Glättung (DES)'],
      ['Trend + Saisonalität', 'Dreifache Exp. Glättung (Holt-Winters)'],
      ['Gleichgewichtete letzte T Werte', 'Gleitender Durchschnitt (MA)']
    ],
    explanation: 'Die Modellwahl folgt strikt dem Muster in den Daten: SES hat nur Niveau, DES ergänzt Trend, Holt-Winters ergänzt Saisonfaktoren.'
  },
  {
    id: 'ts-3',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Bei der Einfachen Exponentiellen Glättung (SES) gilt α = 0,2. Die alte Prognose war ŷ = 100, die tatsächliche Nachfrage war y = 120.',
    question: 'Wie hoch ist die neue Prognose ŷ_{t,t+1} = α·y_t + (1−α)·ŷ_{t−1,t}?',
    type: 'slider',
    min: 95,
    max: 125,
    step: 1,
    start: 110,
    answer: 104,
    tolerance: 0,
    unit: '',
    explanation: 'ŷ = 0,2 · 120 + 0,8 · 100 = 24 + 80 = 104. Die Prognose bewegt sich um 20 % des Fehlers Richtung neuer Nachfrage.'
  },
  {
    id: 'ts-4',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Du justierst den Glättungsfaktor α (0 < α < 1) bei der Einfachen Exponentiellen Glättung.',
    question: 'Wie verhält sich die SES-Prognose, wenn du ein sehr kleines α (z. B. 0,05) wählst?',
    options: [
      'Sie reagiert sehr träge auf Nachfrageänderungen und gewichtet auch ältere Daten relativ stark',
      'Sie reagiert extrem nervös auf jede einzelne Zufallsschwankung',
      'Sie übernimmt fast ausschließlich den allerletzten Nachfragewert y_t',
      'Die Summe aller Gewichte wird dadurch größer als 1'
    ],
    correct: 0,
    explanation: 'Kleines α glättet stark (träge Reaktion); großes α (nahe 1) gewichtet den neuesten Wert stark und reagiert nervös. Die Gewichtssumme bleibt stets 1.'
  },
  {
    id: 'ts-5',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Ergänze die Formel der Einfachen Exponentiellen Glättung aus der Formelsammlung.',
    question: 'Welcher Faktor fehlt in der SES-Gleichung?',
    type: 'code_fill',
    codeBefore: 'ŷ_{t,t+1} = α·y_t + ',
    codeAfter: '·ŷ_{t−1,t}',
    options: ['(1 − α)', '(1 + α)', 'α²', '1 / α'],
    correct: 0,
    explanation: 'Neuer Wert und alte Prognose werden konvex gewichtet: α + (1 − α) = 1.'
  },
  {
    id: 'ts-6',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'In der Shampoo-Zeitreihe steigt die Nachfrage stetig mit einem klaren Aufwärtstrend an.',
    question: 'Was passiert systematisch, wenn du trotzdem nur die Einfache Exponentielle Glättung (SES) anwendest?',
    options: [
      'Die SES-Prognose hinkt dem steigenden Trend dauerhaft hinterher (systematische Unterschätzung)',
      'Die SES-Prognose überschätzt den Trend systematisch immer stärker',
      'SES erkennt den linearen Trend automatisch nach zwei Perioden',
      'Der MSE wird automatisch kleiner als bei der Doppelten Exponentiellen Glättung'
    ],
    correct: 0,
    explanation: 'Weil SES nur historische Werte mittelt, bleibt sie bei einem Aufwärtstrend permanent unter den aktuellen Werten – hier braucht man DES!'
  },
  {
    id: 'ts-7',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Doppelte Exponentielle Glättung (DES): Nach Periode 2 kennst du Niveau a₂ = 10 und Trend b₂ = 2,1.',
    question: 'Wie lautet die Prognose für Periode 4 (also τ = 2 Schritte voraus: ŷ_{2,4} = a₂ + b₂·τ)?',
    type: 'slider',
    min: 10,
    max: 20,
    step: 0.1,
    start: 12,
    answer: 14.2,
    tolerance: 0.1,
    unit: '',
    explanation: 'ŷ_{2,4} = a₂ + b₂ · 2 = 10 + 2,1 · 2 = 14,2 (exakt das Vorlesungsbeispiel!).'
  },
  {
    id: 'ts-8',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Ergänze die Trend-Update-Gleichung der Doppelten Exponentiellen Glättung.',
    question: 'Was wird in der Formel für b_t mit β gewichtet?',
    type: 'code_fill',
    codeBefore: 'b_t = β · (',
    codeAfter: ') + (1 − β)·b_{t−1}',
    options: ['a_t − a_{t−1}', 'y_t − y_{t−1}', 'a_t + b_{t−1}', 'y_t / a_t'],
    correct: 0,
    explanation: 'Die neue Steigung b_t glättet die jüngste Änderung des Niveaus (a_t − a_{t−1}) mit dem bisherigen Trend b_{t−1}.'
  },
  {
    id: 'ts-9',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Bei Holt-Winters (Dreifache Exponentielle Glättung) hat die Sommersaison den Saisonfaktor c₁ = 1,20 und der Winter c₂ = 0,80.',
    question: 'Was bedeutet ein Saisonfaktor von c₁ = 1,20 inhaltlich?',
    options: [
      'Die Nachfrage liegt in dieser Saisonperiode durchschnittlich 20 % über dem Trendniveau',
      'Die Nachfrage steigt in jeder Periode um absolut 1,20 Stück',
      'Der Glättungsfaktor γ wurde auf 1,20 gesetzt',
      '20 % der Kunden kaufen im Sommer überhaupt kein Produkt'
    ],
    correct: 0,
    explanation: 'Saisonfaktoren wirken multiplikativ: c = 1,20 heißt +20 % über Trend, c = 0,80 heißt −20 % unter Trend; ihr Durchschnitt über eine Saison beträgt 1,0.'
  },
  {
    id: 'ts-10',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Eis-Beispiel (Holt-Winters): Trendfunktion 48 + 20·t und normalisierte Faktoren c₁ = 1,20 (Sommer), c₂ = 0,80 (Winter).',
    question: 'Wie lautet die Prognose für Periode t = 5 (Sommer, c₁ = 1,20)?',
    type: 'slider',
    min: 120,
    max: 210,
    step: 0.4,
    start: 150,
    answer: 177.6,
    tolerance: 0.5,
    unit: ' t',
    explanation: 'ŷ = (48 + 20 · 5) · 1,20 = 148 · 1,20 = 177,6 Tonnen Eis.'
  },
  {
    id: 'ts-11',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Du initialisierst das Holt-Winters-Verfahren anhand vergangener Saisons.',
    question: 'Bringe die 4 Initialisierungsschritte aus der Vorlesung in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Saisonmittelwerte μ₁ … μ_N berechnen und Trend (a_init, b_init) schätzen',
      'Nachfragen durch die Trendwerte teilen (Trendbereinigung)',
      'Saisonfaktoren mitteln und auf Durchschnitt 1,0 normalisieren',
      'Prognose als (a_init + b_init·t) · c_t berechnen'
    ],
    explanation: 'Erst wird der langfristige Trend herausgerechnet, dann werden die relativen Saisonfaktoren geschätzt, normalisiert und schließlich mit dem Trend multipliziert.'
  },
  {
    id: 'ts-12',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Vergleiche die drei Prognosefehlermaße MSE, MAD und MAPE.',
    question: 'Ordne jedem Fehlermaß seine besondere Stärke zu.',
    type: 'match',
    pairs: [
      ['MSE', 'Gute theoretische Eigenschaften (z. B. für Sicherheitsbestand)'],
      ['MAD', 'Intuitiv interpretierbar in Originaleinheit (z. B. Stück)'],
      ['MAPE', 'Prozentual – vergleicht Produkte mit unterschiedlichem Niveau'],
      ['Tracking Signal', 'Erkennt systematische (strukturelle) Prognosefehler']
    ],
    explanation: 'MSE bestraft große Ausreißer quadratisch, MAD bleibt in Stück, MAPE erlaubt produktübergreifende Vergleiche in Prozent.'
  },
  {
    id: 'ts-13',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Beim Vergleich von gleitenden Durchschnitten mit T = 1, 2, 3, 4 auf derselben Datenreihe berechnest du den MSE.',
    question: 'Worauf musst du zwingend achten, damit der MSE-Vergleich fair bleibt?',
    options: [
      'Der MSE muss für alle T-Werte über exakt dieselben Perioden berechnet werden',
      'Für jedes T nutzt man möglichst viele verschiedene Perioden',
      'Man darf nur Perioden mit positivem Fehler einbeziehen',
      'T = 1 hat grundsätzlich immer den kleinsten MSE'
    ],
    correct: 0,
    explanation: 'Da größere T mehr Vorlaufperioden brauchen, muss der MSE für alle Varianten über denselben Auswertungszeitraum (z. B. Perioden 5 bis 11) berechnet werden.'
  },
  {
    id: 'ts-14',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Ergänze die Definition des Tracking Signals TS_t aus der Formelsammlung.',
    question: 'Wie wird TS_t aus dem geglätteten Fehler SE_t und SAE_t berechnet?',
    type: 'code_fill',
    codeBefore: 'TS_t = ',
    codeAfter: ' / SAE_t',
    options: ['SE_t', '|ε_t|', 'MSE', 'α · ε_t'],
    correct: 0,
    explanation: 'TS_t = SE_t / SAE_t teilt den vorzeichenbehafteten geglätteten Fehler durch den geglätteten absoluten Fehler und liegt stets in [−1, +1].'
  },
  {
    id: 'ts-15',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Im Toilettenpapier-Beispiel (φ = 0,1) gilt der Grenzwert |TS_t| > 0,51 als Warnsignal für strukturelle Fehler.',
    question: 'Tippe in der Tabelle das erste Datum an, an dem das Tracking Signal die Überprüfungsgrenze |TS_t| > 0,51 überschreitet.',
    type: 'table_tap',
    headers: ['Datum', 'y_t', 'TS_t'],
    rows: [
      ['09.02.20', '9.900', '−0,17'],
      ['23.02.20', '11.700', '−0,55'],
      ['08.03.20', '22.500', '−0,87'],
      ['15.03.20', '72.000', '−0,97']
    ],
    targetCells: ['1-2'],
    explanation: 'Bereits am 23.02.20 überschreitet |−0,55| = 0,55 die Schwelle 0,51 – das Tracking Signal schlägt frühzeitig Alarm, weil die Prognose systematisch zu tief liegt.'
  },
  {
    id: 'ts-16',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Wenn ausnahmslos alle Prognosefehler ε_t = ŷ_t − y_t positiv sind (die Prognose liegt also immer zu hoch):',
    question: 'Welchen Extremwert nimmt das Tracking Signal TS_t = SE_t / SAE_t an?',
    type: 'slider',
    min: -1,
    max: 1,
    step: 0.25,
    start: 0,
    answer: 1,
    tolerance: 0,
    unit: '',
    explanation: 'Sind alle Fehler positiv, gilt |ε_t| = ε_t und damit SE_t = SAE_t → TS_t = +1. Sind alle Fehler negativ, ergibt sich TS_t = −1.'
  },
  {
    id: 'ts-17',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Das Tracking Signal schlägt dauerhaft an: „Die Welt hat sich geändert – das Modell aber noch nicht.“',
    question: 'Wie reagiert man laut Vorlesung richtig auf einen strukturellen Prognosefehler?',
    options: [
      'Grundlegende Anpassung des Modells (z. B. Strukturwechsel, neue Einflussgrößen, Parameter-Rekalibrierung)',
      'Einfach dauerhaft einen pauschalen Korrekturfaktor addieren und nichts weiter prüfen',
      'Den Grenzwert des Tracking Signals von 0,51 auf 0,99 hochsetzen',
      'Die Fehlermaße ignorieren, da sich Abweichungen irgendwann aufheben'
    ],
    correct: 0,
    explanation: 'Ein struktureller Fehler zeigt, dass sich der zugrundeliegende Nachfrageprozess geändert hat – man muss Modellstruktur, Treiber oder Parameter überarbeiten.'
  },
  {
    id: 'ts-18',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Blitz-Check zu gleitenden Durchschnitten (MA).',
    question: 'Ein gleitender Durchschnitt mit T = 1 übernimmt immer exakt die Nachfrage der Vorperiode und reagiert deshalb besonders nervös.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Bei T = 1 (naive Prognose) fließen keinerlei ältere Werte ein – jede einzelne Zufallsschwankung schlägt 1:1 durch.'
  },
  {
    id: 'ts-19',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Blitz-Check zur Einfachen Exponentiellen Glättung (SES).',
    question: 'Bei der SES sind die Gewichte der vergangenen Perioden alle gleich groß (1/T).',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Gleichgewichtung mit 1/T ist der gleitende Durchschnitt (MA). Bei SES nehmen die Gewichte exponentiell mit dem Alter ab: α·(1−α)^τ.'
  },
  {
    id: 'ts-20',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Blitz-Check zum Tracking Signal.',
    question: 'Ein Tracking Signal nahe 0 bedeutet, dass positive und negative Prognosefehler sich im Mittel gut ausgleichen (kein struktureller Bias).',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Wenn positive und negative Fehler sich die Waage halten, bleibt SE_t klein gegenüber SAE_t und TS_t pendelt ruhig um 0.'
  },

  /* ========================================================================
     KAPITEL 4: PROZESSDESIGN & FLOW (20 Fragen: proc-1 .. proc-20)
     ======================================================================== */
  {
    id: 'proc-1',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'Druckerei-Fallstudie: Ein Broschüren-Auftrag durchläuft Formatierung (40 Min), Druck (10 Min Rüsten + 50 Min Bearbeiten) und Bindung (50 Min).',
    question: 'Wie hoch ist die gesamte Durchlaufzeit (ohne Wartezeiten)?',
    type: 'slider',
    min: 90,
    max: 210,
    step: 5,
    start: 120,
    answer: 150,
    tolerance: 0,
    unit: ' Min',
    explanation: 'Belegungszeiten: Formatierung 40 + Druck 60 (10+50) + Bindung 50 = 150 Minuten Durchlaufzeit. Plus 50 Min Transport ergibt 200 Min Lieferzeit.'
  },
  {
    id: 'proc-2',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'In derselben Druckerei dauern Formatierung 40 Min, Druck 60 Min und Bindung 50 Min pro Auftrag.',
    question: 'Tippe in der Tabelle den Engpass-Prozessschritt (Bottleneck) an.',
    type: 'table_tap',
    headers: ['Schritt', 'Belegungszeit', 'Kapazität/h'],
    rows: [
      ['Formatierung', '40 Min', '1,50'],
      ['Druck', '60 Min', '1,00'],
      ['Bindung', '50 Min', '1,20']
    ],
    targetCells: ['1-1'],
    explanation: 'Der Druck hat mit 60 Min die längste Belegungszeit und damit die niedrigste Kapazität (1,00 Auftrag/h) – er ist der Engpass.'
  },
  {
    id: 'proc-3',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Benetton hat seinen Produktionsprozess revolutioniert, indem Pullover erst nach dem Nähen gefärbt werden (statt gefärbte Wolle zu vernähen).',
    question: 'Welche Gestaltungsoption der Prozessoptimierung ist dieses berühmte Postponement-Beispiel?',
    options: [
      'Prozessvertauschung (Reihenfolge von Schritten ändern)',
      'Prozessautomatisierung durch Roboter',
      'Prozessparallelisierung',
      'Komplette Eliminierung der Qualitätsprüfung'
    ],
    correct: 0,
    explanation: 'Durch Prozessvertauschung (Nähen vor Färben = Postponement) kann Benetton kurzfristig auf echte Farbtrends reagieren und reduziert Ladenhüter.'
  },
  {
    id: 'proc-4',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Ordne die vier Gestaltungsoptionen der Prozessoptimierung ihren Praxisbeispielen zu.',
    type: 'match',
    pairs: [
      ['Prozessstandardisierung', 'Einheitliche Arbeitsanweisungen in der Montage'],
      ['Prozessvereinfachung', 'Lean-Ansatz & Wegfall unnötiger Freigaben'],
      ['Prozessparallelisierung', 'Simultaneous Engineering in der Entwicklung'],
      ['Prozessdigitalisierung', 'Digital Twin & Echtzeit-Workflow-Tracking']
    ],
    explanation: 'Jede Gestaltungsoption verbessert bestimmte Zielgrößen (z. B. Geschwindigkeit oder Qualität), löst aber oft auch Zielkonflikte (z. B. Investitionskosten oder geringere Flexibilität) aus.'
  },
  {
    id: 'proc-5',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'In der Druckerei treffen Kundenaufträge im Abstand von 60 Min ein (Taktzeit). Durch kleine Störungen liegt die effektive Zykluszeit am Engpass Druck bei 60,6 Min.',
    question: 'Was passiert mit der Termintreue bei einer zugesagten Lieferzeit von 230 Min (30 Min Puffer)?',
    options: [
      'Jeder Auftrag wartet 0,6 Min länger als sein Vorgänger – ab dem 50. Auftrag wird jeder Termin verfehlt (0 % Termintreue)',
      'Der Puffer von 30 Min fängt den Unterschied dauerhaft ab (100 % Termintreue)',
      'Nur jeder zehnte Auftrag verspätet sich leicht, danach erholt sich das System',
      'Die Formatierung übernimmt automatisch die überschüssige Drucklast'
    ],
    correct: 0,
    explanation: 'Sobald Zykluszeit > Taktzeit (60,6 > 60 Min), wächst der Rückstand unaufhaltsam um 0,6 Min pro Auftrag: Nach 30 / 0,6 = 50 Aufträgen ist der Puffer aufgebraucht!'
  },
  {
    id: 'proc-6',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Ergänze die Bedingung für dauerhafte Termintreue zwischen Zykluszeit und Taktzeit.',
    question: 'Welches Vergleichszeichen muss gelten, damit der Prozess die Nachfrage bedienen kann?',
    type: 'code_fill',
    codeBefore: 'Bedingung für Termintreue: Zykluszeit ',
    codeAfter: ' Taktzeit',
    options: ['≤', '>', '≠', '× 2 ='],
    correct: 0,
    explanation: 'Der Prozess muss mindestens so schnell fertigstellen (Zykluszeit) wie Kunden nachfragen (Taktzeit): Zykluszeit ≤ Taktzeit.'
  },
  {
    id: 'proc-7',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'In der Druckerei wird die Rüstzeit am Engpass „Druck“ per SMED von 10 auf 5 Minuten halbiert.',
    question: 'Wie ändert sich dadurch die Auslastung am Druck (bei 1 Auftrag/h und 99 % Verfügbarkeit)?',
    options: [
      'Sie sinkt von 101 % auf ca. 93 % – der Rückstand verschwindet und die Termintreue steigt auf 100 %',
      'Sie bleibt unverändert, weil die Bindung unverändert 50 Min dauert',
      'Sie steigt weiter an, weil schneller gerüstet wird',
      'Nur die Formatierung profitiert davon'
    ],
    correct: 0,
    explanation: 'Die effektive Belegungszeit am Engpass sinkt von 60,6 auf 55,6 Min (< 60 Min Taktzeit) – schon 5 Min weniger Rüsten schaffen 8 % Kapazitätsreserve!'
  },
  {
    id: 'proc-8',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Du wendest die Theory of Constraints (Goldratt) auf eine Produktionslinie an.',
    question: 'Bringe die fünf Fokussierungsschritte der Theory of Constraints in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Engpass identifizieren',
      'Engpass ausschöpfen (keine Ausfälle, kein Leerlauf)',
      'Alles andere dem Engpass unterordnen',
      'Engpass erweitern (z. B. Rüstzeit senken)',
      'Von vorn beginnen (prüfen, ob ein neuer Engpass entstand)'
    ],
    explanation: 'Die 5 Schritte verhindern Aktionismus an Nicht-Engpässen und fokussieren jede Verbesserung exakt auf das Nadelöhr des Systems.'
  },
  {
    id: 'proc-9',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Qualitätsrechnung in der Druckerei: Eine Broschüre hat 20 Seiten. Pro Seite liegt die Druckfehlerrate bei 0,2 % (unabhängig).',
    question: 'Wie berechnet sich die Wahrscheinlichkeit, dass eine komplette 20-seitige Broschüre fehlerfrei gedruckt wird?',
    type: 'code_fill',
    codeBefore: 'P(fehlerfreie Broschüre) = ',
    codeAfter: '  ≈ 96,08 %',
    options: ['(1 − 0,002)²⁰', '1 − 20 · 0,2', '0,002²⁰', '(1 − 0,02)²⁰'],
    correct: 0,
    explanation: 'Alle 20 Seiten müssen fehlerfrei sein: (1 − 0,002)^20 = 0,998^20 ≈ 0,9608 = 96,08 %. Multipliziert mit 99,7 % Bindung ergibt sich 95,79 % Gesamtqualität.'
  },
  {
    id: 'proc-10',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Du ordnest Fertigungstypen in die Produkt-Prozess-Matrix (Volumen vs. Varietät) ein.',
    question: 'Welche Betriebe liegen typischerweise auf der „natürlichen Diagonale“ der Produkt-Prozess-Matrix?',
    type: 'matrix_tap',
    colHeaders: ['Vol. niedrig', 'Vol. mittel', 'Vol. hoch'],
    rowHeaders: ['Var. hoch', 'Var. mittel', 'Var. niedrig'],
    values: ['Projekt / Einzel', 'Zu starr', 'Mass Cust.', 'Zu teuer', 'Serie', 'Engpass', 'Ineffizient', 'Zu flexibel', 'Masse / Kont.'],
    targetIndices: [0, 4, 8],
    explanation: 'Die natürliche Diagonale verbindet hohe Varietät/niedriges Volumen (Projekt/Einzel) über Serie bis zu niedriger Varietät/hohem Volumen (Masse/Kontinuierlich).'
  },
  {
    id: 'proc-11',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Wie gelingt Unternehmen „Mass Customization“ (hohe Varietät trotz hohem Volumen, abseits der klassischen Diagonale)?',
    options: [
      'Durch Modularisierung und Postponement (späte Variantenbildung)',
      'Durch reine Handarbeit ohne standardisierte Bauteile',
      'Durch Abschaffung jeglicher Kundenwünsche',
      'Durch Verzicht auf Qualitätskontrollen'
    ],
    correct: 0,
    explanation: 'Standardisierte Module werden in hoher Stückzahl günstig vorgefertigt und erst kurz vor der Auslieferung kundenspezifisch kombiniert (Postponement).'
  },
  {
    id: 'proc-12',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'In der Vorlesung wird der Formel-1-Boxenstopp von 1950 (~67 Sek.) mit 2026 (< 2 Sek.) verglichen.',
    question: 'Welche Gestaltungsprinzipien machen den modernen F1-Boxenstopp so extrem schnell?',
    options: [
      'Maximale Parallelisierung, strikte Standardisierung, klare Rollen und spezialisiertes Werkzeug',
      'Sequentielle Abarbeitung durch eine einzige Person mit Standard-Schraubenschlüssel',
      'Verzicht auf jegliches Training vor dem Rennen',
      'Erhöhung der Wartezeit zwischen den einzelnen Rädern'
    ],
    correct: 0,
    explanation: 'Über 20 Spezialisten arbeiten exakt choreografiert parallel mit standardisierten Abläufen und Spezialwerkzeugen – klassische Lean- und Prozessdesign-Prinzipien.'
  },
  {
    id: 'proc-13',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Ein Unternehmen wie die INGKA Group (IKEA) analysiert Millionen realer Bestellvorgänge mithilfe von Celonis.',
    question: 'Was macht Process Mining im Kern?',
    options: [
      'Es rekonstruiert, visualisiert und verbessert reale Geschäftsprozesse datengetrieben aus IT-Ereignisprotokollen (Event Logs)',
      'Es ersetzt Mitarbeiter vollständig durch manuelle Stoppuhren',
      'Es berechnet ausschließlich lineare Regressionen ohne Prozessbezug',
      'Es schätzt Prozesse rein qualitativ über Experteninterviews'
    ],
    correct: 0,
    explanation: 'Process Mining liest digitale Spuren (Event Logs) aus ERP-/IT-Systemen aus und macht echte Abläufe, Schleifen und Engpässe transparent.'
  },
  {
    id: 'proc-14',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Eine Fertigung hat 480 verfügbare Arbeitsminuten am Tag und soll 60 Kundenaufträge pro Tag bedienen.',
    question: 'Wie groß ist die nachfrageseitige Taktzeit?',
    type: 'slider',
    min: 2,
    max: 16,
    step: 1,
    start: 10,
    answer: 8,
    tolerance: 0,
    unit: ' Min',
    explanation: 'Taktzeit = verfügbare Zeit / Nachfrage = 480 Min / 60 Aufträge = 8 Minuten pro Auftrag.'
  },
  {
    id: 'proc-15',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Im Prozessdesign ist Kapazität eine besondere Größe im Vergleich zu Qualität, Kosten oder Geschwindigkeit.',
    question: 'Welche Rolle spielt Kapazität in der Übersicht nach Slack et al.?',
    options: [
      'Sie ist keine eigene Zielgröße, sondern eine Restriktion, die begrenzt, welche Zielwerte erreichbar sind',
      'Sie ist die einzige relevante Zielgröße im gesamten OM',
      'Sie hat keinerlei Einfluss auf Lieferzeiten oder Termintreue',
      'Je näher die Auslastung an 100 % liegt, desto stabiler werden die Lieferzeiten'
    ],
    correct: 0,
    explanation: 'Kapazität begrenzt das Machbare: Steigt die Auslastung gegen 100 %, wachsen Wartezeiten überproportional und Termintreue bricht ein.'
  },
  {
    id: 'proc-16',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Vergleiche zwei Analysemethoden des Prozessdesigns: Prozessflussanalyse vs. Warteschlangenanalyse.',
    question: 'Worin liegt der wichtigste Unterschied?',
    options: [
      'Prozessflussanalyse arbeitet deterministisch (feste Zeiten); Warteschlangenanalyse berücksichtigt stochastische Schwankungen und Wartezeiten',
      'Warteschlangenanalyse betrachtet nur Kosten, niemals Zeiten',
      'Prozessflussanalyse gilt nur für Callcenter, nicht für Fabriken',
      'Beide Methoden ignorieren Engpässe vollständig'
    ],
    correct: 0,
    explanation: 'Die Prozessflussanalyse liefert schnelle deterministische Kennzahlen; sobald Zufall bei Ankünften und Bearbeitungszeiten zählt, braucht man Warteschlangenmodelle.'
  },
  {
    id: 'proc-17',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Im Druckerei-Beispiel läuft der Prozess mit 1 Auftrag/h Durchsatz und 2,5 Stunden (150 Min) Durchlaufzeit.',
    question: 'Wie viele Aufträge befinden sich nach Little’s Law im Schnitt gleichzeitig in der Produktion?',
    type: 'slider',
    min: 0.5,
    max: 5,
    step: 0.5,
    start: 1.5,
    answer: 2.5,
    tolerance: 0,
    unit: ' Auftr.',
    explanation: 'L = λ · W = 1 Auftrag/h × 2,5 h = 2,5 Aufträge – im Gantt-Diagramm sind tatsächlich stets 2 bis 3 Aufträge gleichzeitig aktiv!'
  },
  {
    id: 'proc-18',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Blitz-Check zur Theory of Constraints.',
    question: 'Eine Stunde Zeitersparnis an einem Nicht-Engpass erhöht sofort die Gesamtkapazität des gesamten Prozesses.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Laut Goldratt ist eine an einem Nicht-Engpass gewonnene Stunde eine Illusion – nur der Engpass begrenzt den Gesamtdurchsatz.'
  },
  {
    id: 'proc-19',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Blitz-Check zu Durchlaufzeit vs. Lieferzeit.',
    question: 'Die Lieferzeit umfasst die Durchlaufzeit in der Produktion zuzüglich nachgelagerter Transportzeit zum Kunden.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Durchlaufzeit misst Produktionsbeginn bis Fertigstellung (150 Min); die Lieferzeit misst Auftragseingang bis Übergabe beim Kunden (150 + 50 = 200 Min).'
  },
  {
    id: 'proc-20',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Blitz-Check zur Taktzeit.',
    question: 'Die Taktzeit wird durch die schnellste Maschine im Werk vorgegeben, nicht durch die Kundennachfrage.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Die Taktzeit ist rein nachfrageseitig (verfügbare Zeit / Nachfrage). Die Zykluszeit hingegen ist kapazitätsseitig (durch den Engpass bestimmt).'
  },
  /* ========================================================================
     KAPITEL 5: WARTESCHLANGEN M/M/1 (20 Fragen: queue-1 .. queue-20)
     ======================================================================== */
  {
    id: 'queue-1',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'In der Postfiliale (M/M/1) kommen im Schnitt λ = 18 Kunden/h an; der Schalter schafft μ = 30 Kunden/h.',
    question: 'Wie hoch ist die Auslastung ρ = λ / μ des Postmitarbeiters in Prozent?',
    type: 'slider',
    min: 20,
    max: 95,
    step: 5,
    start: 50,
    answer: 60,
    tolerance: 0,
    unit: ' %',
    explanation: 'ρ = λ / μ = 18 / 30 = 0,60 = 60 %. Da ρ < 1 gilt, ist die Warteschlange stabil.'
  },
  {
    id: 'queue-2',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Eine Warteschlange wird nach Kendall-Notation als „M/M/1“ bezeichnet.',
    question: 'Wofür stehen die drei Symbole in M/M/1?',
    options: [
      'Poisson-Ankünfte (exp. Zwischenankunftszeit) / exponentialverteilte Bedienzeit / 1 Server',
      'Maximale Menge / Minimale Zeit / 1 Wartezimmer',
      'Mittlere Nachfrage / Konstante Bedienzeit / unendlich viele Server',
      'Deterministische Ankünfte / Deterministische Bedienzeit / 1 Kunde'
    ],
    correct: 0,
    explanation: 'M steht für Markov/gedächtnislos (Poisson-Ankünfte bzw. exponentielle Zeiten), D für deterministisch, G für generell; die Zahl gibt die Anzahl Server c an.'
  },
  {
    id: 'queue-3',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In einem M/M/1-System liegt die Auslastung bei ρ = 0,80 (80 %).',
    question: 'Wie viele Kunden befinden sich durchschnittlich im gesamten System (LS = ρ / (1 − ρ))?',
    type: 'slider',
    min: 0.5,
    max: 10,
    step: 0.5,
    start: 2,
    answer: 4,
    tolerance: 0,
    unit: ' Ku.',
    explanation: 'LS = 0,8 / (1 − 0,8) = 0,8 / 0,2 = 4 Kunden im System (davon 0,8 am Server und LQ = 3,2 in der Warteschlange).'
  },
  {
    id: 'queue-4',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Vergleiche ein M/M/1-System bei ρ = 0,50 vs. ρ = 0,90.',
    question: 'Wie stark steigt die mittlere Kundenzahl im System LS = ρ / (1 − ρ), wenn ρ von 50 % auf 90 % erhöht wird?',
    options: [
      'Sie verneunfacht sich – von 1 Kunden auf 9 Kunden im System',
      'Sie verdoppelt sich lediglich von 1 auf 2 Kunden',
      'Sie bleibt konstant bei 1 Kunden',
      'Sie steigt nur um genau 40 % auf 1,4 Kunden'
    ],
    correct: 0,
    explanation: 'Bei ρ = 0,5 ist LS = 0,5/0,5 = 1; bei ρ = 0,9 ist LS = 0,9/0,1 = 9! Warteschlangen explodieren hyperbolisch bei Annäherung an 100 % Auslastung.'
  },
  {
    id: 'queue-5',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Ergänze die M/M/1-Formel für die erwartete Kundenzahl in der Warteschlange LQ.',
    question: 'Welcher Ausdruck gehört in den Zähler von LQ?',
    type: 'code_fill',
    codeBefore: 'LQ = ',
    codeAfter: ' / (1 − ρ)',
    options: ['ρ²', 'ρ', '1 − ρ', 'λ · μ'],
    correct: 0,
    explanation: 'Für das System gilt LS = ρ / (1 − ρ), für die reine Warteschlange gilt LQ = ρ² / (1 − ρ). Die Differenz LS − LQ ist exakt ρ.'
  },
  {
    id: 'queue-6',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In der Postfiliale (M/M/1) beträgt die Auslastung ρ = 0,75.',
    question: 'Mit welcher Wahrscheinlichkeit ist die gesamte Postfiliale leer (P₀ im System)?',
    type: 'slider',
    min: 0,
    max: 100,
    step: 5,
    start: 50,
    answer: 25,
    tolerance: 0,
    unit: ' %',
    explanation: 'Im System gilt P₀ = 1 − ρ = 1 − 0,75 = 0,25 = 25 % Leerlaufwahrscheinlichkeit.'
  },
  {
    id: 'queue-7',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Gleiche Postfiliale mit ρ = 0,60 (60 %). Du willst wissen, mit welcher Wahrscheinlichkeit niemand warten muss (P₀ in der Warteschlange).',
    question: 'Wie groß ist P₀(Warteschlange) = 1 − ρ² in Prozent?',
    type: 'slider',
    min: 10,
    max: 90,
    step: 2,
    start: 40,
    answer: 64,
    tolerance: 1,
    unit: ' %',
    explanation: 'Die Warteschlange ist leer, wenn 0 ODER 1 Kunde im System ist: P₀(Q) = (1 − ρ) + ρ(1 − ρ) = 1 − ρ² = 1 − 0,36 = 0,64 = 64 %!'
  },
  {
    id: 'queue-8',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Ordne die vier zentralen M/M/1-Kennzahlen ihrer genauen Bedeutung zu.',
    type: 'match',
    pairs: [
      ['LS', 'Erwartete Kundenzahl im gesamten System'],
      ['LQ', 'Erwartete Kundenzahl nur in der Warteschlange'],
      ['WS', 'Mittlere Verweilzeit (Warten + Bedienung)'],
      ['WQ', 'Mittlere reine Wartezeit bis Bedienbeginn']
    ],
    explanation: 'S steht immer für System (inkl. Server), Q steht für Queue (nur Warteschlange). Es gilt stets WS = WQ + 1/μ und LS = LQ + ρ.'
  },
  {
    id: 'queue-9',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Im Vorlesungsbeispiel Postfiliale kommen λ = 22 Kunden/h an und im Schnitt befinden sich LS = 2,75 Kunden im System.',
    question: 'Wie lange bleibt ein Kunde laut Little’s Law (WS = LS / λ) im Schnitt in der Postfiliale (in Minuten)?',
    type: 'slider',
    min: 2,
    max: 15,
    step: 0.5,
    start: 10,
    answer: 7.5,
    tolerance: 0.3,
    unit: ' Min',
    explanation: 'WS = LS / λ = 2,75 / 22 = 0,125 Stunden = 0,125 × 60 = 7,5 Minuten.'
  },
  {
    id: 'queue-10',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Die VUT-Gleichung lautet WQ ≈ ((c_A² + c_S²)/2) · (ρ/(1−ρ)) · S.',
    question: 'Ordne die drei Buchstaben V, U und T den passenden Gestaltungshebeln zu.',
    type: 'match',
    pairs: [
      ['V (Variabilität)', 'Standardisierung & Glättung der Ankünfte (c_A, c_S ↓)'],
      ['U (Auslastung)', 'Kapazitätsreserve & Parallelisierung (ρ ↓)'],
      ['T (Abfertigungszeit)', 'Prozessvereinfachung & Rüstzeitreduktion (S ↓)'],
      ['Sonderfall M/M/1', 'c_A = c_S = 1 ⇒ V = 1 (exakte M/M/1-Formel)']
    ],
    explanation: 'Die VUT-Gleichung (Kingman) zeigt alle drei Stellschrauben gegen Wartezeit: Variabilität senken, Auslastung puffern oder Bedienzeit verkürzen.'
  },
  {
    id: 'queue-11',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In einem Warteschlangennetzwerk kommen λ = 9 Aufträge/h an einer Prüfstation an. Mit p = 10 % muss ein Auftrag nachgearbeitet werden und durchläuft dieselbe Station erneut (Rekursion).',
    question: 'Wie hoch ist die effektive Ankunftsrate λ* = λ / (1 − p)?',
    type: 'slider',
    min: 9,
    max: 14,
    step: 0.5,
    start: 10.5,
    answer: 10,
    tolerance: 0,
    unit: ' /h',
    explanation: 'Durch die 10 %-Rückkopplung erhöht sich die effektive Ankunftsrate auf λ* = 9 / (1 − 0,10) = 9 / 0,9 = 10 Aufträge/h.'
  },
  {
    id: 'queue-12',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Ergänze die Rekursionsformel aus der Formelsammlung für eine Station mit Rücklaufanteil p.',
    question: 'Welcher Term gehört in den Nenner?',
    type: 'code_fill',
    codeBefore: 'λ* = λ / ',
    codeAfter: '',
    options: ['(1 − p)', '(1 + p)', 'p', '1 − ρ'],
    correct: 0,
    explanation: 'Die geometrische Reihe λ + p·λ + p²·λ + … summiert sich exakt zu λ* = λ / (1 − p).'
  },
  {
    id: 'queue-13',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Ein Datenstrom von λ = 10 Aufträgen/h teilt sich an einer Weiche zu 30 % auf Station A und zu 70 % auf Station B auf; danach fließen beide wieder an Station C zusammen.',
    question: 'Welche Ankunftsrate λ₃ trifft an Station C ein (ohne Ausschuss)?',
    type: 'slider',
    min: 3,
    max: 15,
    step: 1,
    start: 7,
    answer: 10,
    tolerance: 0,
    unit: ' /h',
    explanation: 'Aufteilung: λ_A = 3/h, λ_B = 7/h. Zusammenführung addiert die Raten wieder: λ_C = 3 + 7 = 10 Aufträge/h.'
  },
  {
    id: 'queue-14',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Im Netzwerk-Beispiel der Vorlesung hat ein Prozess 3 M/M/1-Stationen mit LS₁ = 1,00, LS₂ = 3,55 und LS₃ = 1,00.',
    question: 'Wie bestimmt man die durchschnittliche Gesamtzahl an Aufträgen im Netzwerk?',
    options: [
      'Einfach die Erwartungswerte addieren: LS_ges = LS₁ + LS₂ + LS₃ = 5,55 Aufträge',
      'Nur das Maximum der drei Stationen nehmen (3,55)',
      'Alle drei Werte miteinander multiplizieren',
      'Den Durchschnitt der drei Stationen bilden'
    ],
    correct: 0,
    explanation: 'Bei Kombination unabhängiger M/M/1-Stationen (Jackson-Netzwerk) addieren sich die mittleren Bestände LS_i der einzelnen Stationen einfach zum Gesamtbestand.'
  },
  {
    id: 'queue-15',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In einem M/M/1-System ist die mittlere Zwischenankunftszeit A = 0,25 Stunden/Kunde.',
    question: 'Wie groß ist die zugehörige Ankunftsrate λ = 1 / A?',
    type: 'slider',
    min: 1,
    max: 10,
    step: 1,
    start: 2,
    answer: 4,
    tolerance: 0,
    unit: ' Ku./h',
    explanation: 'Alle 0,25 h (= 15 Min) ein Kunde bedeutet λ = 1 / 0,25 = 4 Kunden pro Stunde.'
  },
  {
    id: 'queue-16',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Ein Prozessdesigner prüft, welche Bedingung für ein stabiles M/M/1-System zwingend erfüllt sein muss.',
    question: 'Tippe in der Tabelle die Station an, deren Warteschlange instabil ist (unbegrenzt wächst).',
    type: 'table_tap',
    headers: ['Station', 'λ [Auftr./h]', 'μ [Auftr./h]'],
    rows: [
      ['Station 1', '12', '15'],
      ['Station 2', '18', '18'],
      ['Station 3', '9', '12']
    ],
    targetCells: ['1-1'],
    explanation: 'Bei Station 2 ist λ = μ = 18, also ρ = 1,0! In einem stochastischen M/M/1-System wächst die Warteschlange bereits bei ρ ≥ 1 über alle Grenzen.'
  },
  {
    id: 'queue-17',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In der VUT-Gleichung sinkt durch Standardisierung der Abfertigungszeit deren Variationskoeffizient c_S von 1 auf 0 (deterministische Bedienung, M/D/1).',
    question: 'Um wie viel Prozent sinkt dadurch die mittlere Wartezeit WQ im Vergleich zu M/M/1 (c_A = 1)?',
    type: 'slider',
    min: 0,
    max: 100,
    step: 10,
    start: 20,
    answer: 50,
    tolerance: 0,
    unit: ' %',
    explanation: 'Der Variabilitätsfaktor V = (c_A² + c_S²)/2 sinkt von (1+1)/2 = 1 auf (1+0)/2 = 0,5 – die mittlere Wartezeit halbiert sich (minus 50 %)!'
  },
  {
    id: 'queue-18',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Blitz-Check zu M/M/1-Standardannahmen.',
    question: 'Das Standard-M/M/1-Modell setzt einen unbegrenzten Warteraum und die Abfertigungsregel First-Come-First-Served (FCFS) voraus.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Unbeschränkter Warteraum, FCFS-Reihenfolge, Poisson-Ankünfte, exponentielle Bedienzeiten und ρ < 1 sind die Kernannahmen von M/M/1.'
  },
  {
    id: 'queue-19',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Blitz-Check zu Little’s Law.',
    question: 'Little’s Law (L = λ · W) gilt ausschließlich für M/M/1-Warteschlangen mit Exponentialverteilung.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Little’s Law gilt langfristig in JEDEM stabilen System – völlig unabhängig von der Wahrscheinlichkeitsverteilung und Bearbeitungsreihenfolge.'
  },
  {
    id: 'queue-20',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Blitz-Check zur Differenz WS − WQ.',
    question: 'Die Differenz zwischen mittlerer Systemzeit WS und mittlerer Wartezeit WQ entspricht stets der mittleren Abfertigungszeit S = 1/μ.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Ein Kunde wartet zuerst WQ und wird anschließend im Schnitt S = 1/μ lang bedient: WS = WQ + S.'
  },

  /* ========================================================================
     KAPITEL 6: QUALITÄTSMANAGEMENT (20 Fragen: qual-1 .. qual-20)
     ======================================================================== */
  {
    id: 'qual-1',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Im Lehrfall Hinnerk-Cola werden 200-ml-Glasflaschen abgefüllt. Die DIN-Definition beschreibt Qualität sehr präzise.',
    question: 'Wie definiert die DIN-Norm den Begriff „Qualität“?',
    options: [
      'Der Grad, in dem ein Satz inhärenter kennzeichnender Eigenschaften festgelegte Anforderungen erfüllt',
      'Ausschließlich ein möglichst hoher Verkaufspreis im Premiumsegment',
      'Die reine Anzahl durchgeführter Endkontrollen pro Schicht',
      'Nur das subjektive Aussehen der Verpackung'
    ],
    correct: 0,
    explanation: 'Qualität ist nicht automatisch „Luxus“, sondern die Erfüllung festgelegter Anforderungen durch inhärente Produkt- oder Prozesseigenschaften.'
  },
  {
    id: 'qual-2',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Bei Hinnerk-Cola werden vier verschiedene Qualitätskosten-Positionen gebucht.',
    question: 'Ordne jedes Beispiel der richtigen Qualitätskostenart zu.',
    type: 'match',
    pairs: [
      ['Schulung & FMEA vorab', 'Fehlerverhütungskosten'],
      ['Stichproben & Messmittel-Kalibrierung', 'Prüfkosten'],
      ['Unterfüllte Flaschen im Werk aussortieren', 'Interne Fehlerkosten'],
      ['Rückruf & Vertragsstrafen des Handels', 'Externe Fehlerkosten']
    ],
    explanation: 'Fehlerverhütungs- und Prüfkosten sind Übereinstimmungskosten; interne und externe Fehlerkosten sind Abweichungskosten (Zehnerregel: beim Kunden 1.000× teurer!).'
  },
  {
    id: 'qual-3',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Die „Zehnerregel“ der Qualitätskosten vergleicht die Fehlerkosten entlang der Wertschöpfung: 1 € in der Entwicklung → 10 € in der Produktion → 100 € in der Endprüfung.',
    question: 'Welche relative Fehlerkosten-Größenordnung nennt die Zehnerregel, wenn ein Fehler erst beim Kunden entdeckt wird?',
    type: 'slider',
    min: 100,
    max: 1500,
    step: 100,
    start: 500,
    answer: 1000,
    tolerance: 0,
    unit: ' €',
    explanation: 'Mit jeder Stufe verzehnfachen sich die Kosten: 1 € (Entwicklung) → 10 € (Produktion) → 100 € (Endprüfung) → 1.000 € (Kunde). Prävention lohnt sich massiv!'
  },
  {
    id: 'qual-4',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Garvin unterscheidet 8 Qualitätsdimensionen (am Beispiel Hinnerk-Cola).',
    question: 'Ordne vier Garvin-Dimensionen dem passenden Hinnerk-Cola-Beispiel zu.',
    type: 'match',
    pairs: [
      ['Gebrauchsnutzen (Performance)', 'Geschmack, Koffeingehalt, Erfrischung'],
      ['Normgerechtigkeit (Conformance)', 'Füllmenge exakt zwischen 200 und 210 ml'],
      ['Ausstattung (Features)', 'Zuckerfreie Variante, Mehrweg-Glasflasche'],
      ['Haltbarkeit (Durability)', 'Mindesthaltbarkeit ohne Kohlensäureverlust']
    ],
    explanation: 'Garvins 8 Dimensionen machen Qualität greifbar – Normgerechtigkeit und Zuverlässigkeit hängen besonders eng mit der Prozessqualität zusammen.'
  },
  {
    id: 'qual-5',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Ein Six-Sigma-Projekt läuft nach dem strukturierten DMAIC-Zyklus ab.',
    question: 'Bringe die fünf Phasen des DMAIC-Zyklus in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Define (Kundenforderungen & Projektziele festlegen)',
      'Measure (Prozessleistung messen & bewerten)',
      'Analyze (Fehlerursachen systematisch untersuchen)',
      'Improve (Ursachen beheben & Prozess verbessern)',
      'Control (Verbesserten Zustand dauerhaft steuern)'
    ],
    explanation: 'DMAIC strukturiert Six-Sigma-Projekte von der klaren Zieldefinition bis zur nachhaltigen Absicherung per Regelkarte in der Control-Phase.'
  },
  {
    id: 'qual-6',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'In der Vorlesung wird erklärt, warum „Six Sigma“ in der Praxis 3,4 Fehler pro Million (DPMO) bedeutet – obwohl ±6 σ zentriert nur ≈ 0,002 DPMO wären.',
    question: 'Welcher Effekt erklärt die 3,4 DPMO bei Six Sigma?',
    options: [
      'Der langfristige 1,5-σ-Shift des Prozessmittelwerts (Restabstand 4,5 σ zur nächsten Toleranzgrenze)',
      'Ein Rechenfehler in der Normalverteilungstabelle',
      'Die Halbierung der Stichprobengröße bei p-Karten',
      'Dass Toleranzgrenzen nur einseitig geprüft werden'
    ],
    correct: 0,
    explanation: 'Durch Verschleiß, Chargen- und Bedienerwechsel verschiebt sich μ langfristig um bis zu 1,5 σ – jenseits von 4,5 σ liegen genau 3,4 DPMO.'
  },
  {
    id: 'qual-7',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Hinnerk-Cola führt eine FMEA für den potenziellen Fehler „Verschluss undicht“ durch: Bedeutung B = 8, Auftreten A = 4, Entdeckung E = 3.',
    question: 'Wie hoch ist die Risikoprioritätszahl RPZ = B × A × E?',
    type: 'slider',
    min: 20,
    max: 160,
    step: 4,
    start: 60,
    answer: 96,
    tolerance: 0,
    unit: '',
    explanation: 'RPZ = B × A × E = 8 × 4 × 3 = 96. Hohe RPZ-Werte erhalten priorisierte Präventivmaßnahmen (hier: Drehmomentüberwachung).'
  },
  {
    id: 'qual-8',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Vergleiche drei präventive QM-Methoden: FMEA, QFD (House of Quality) und Poka-Yoke.',
    question: 'Was ist das Ziel von Poka-Yoke an der Hinnerk-Cola-Abfüllanlage?',
    options: [
      'Unbeabsichtigte Fehlhandlungen durch einfache technische Vorrichtungen unmöglich machen oder sofort stoppen',
      'Kundenwünsche in eine komplexe Matrix mit technischen Zielwerten übersetzen',
      'Ausschließlich historische Ausschusszahlen am Jahresende auswerten',
      'Rückrufaktionen nach der Auslieferung juristisch begleiten'
    ],
    correct: 0,
    explanation: 'Poka-Yoke verhindert Fehler direkt im Prozess (z. B. Verschließer stoppt bei fehlendem Kronkorken) – Fehler verhindern statt nachträglich prüfen!'
  },
  {
    id: 'qual-9',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Du wählst für verschiedene Qualitätsmerkmale bei Hinnerk-Cola die passende statistische Regelkarte.',
    question: 'Ordne jede der vier Regelkarten ihrem Einsatzbereich zu.',
    type: 'match',
    pairs: [
      ['x̄-Karte', 'Mittelwert eines stetigen Maßes (z. B. Füllmenge in ml)'],
      ['R-Karte', 'Streuung/Spannweite eines stetigen Maßes'],
      ['p-Karte', 'Anteil defekter Einheiten (Binomialverteilung)'],
      ['c-Karte', 'Anzahl einzelner Fehler pro Einheit/Prüflos (Poisson)']
    ],
    explanation: 'Merksatz: Stetig (messen) → x̄- & R-Karte zusammen! Diskret (zählen) → Anteil defekter Stücke = p-Karte, einzelne Fehlerstellen = c-Karte.'
  },
  {
    id: 'qual-10',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Ergänze die Formel für die obere Eingriffsgrenze einer x̄-Karte aus der Formelsammlung.',
    question: 'Welcher Faktor aus der Standardtabelle gehört in die Lücke?',
    type: 'code_fill',
    codeBefore: 'OE_x̄ = x̿ + ',
    codeAfter: ' · R̄',
    options: ['A₂', 'D₄', 'D₃', 'Z'],
    correct: 0,
    explanation: 'Für die x̄-Karte gilt x̿ ± A₂·R̄; D₄ und D₃ gehören dagegen zur R-Karte (OE = D₄·R̄, UE = D₃·R̄).'
  },
  {
    id: 'qual-11',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'In der Qualitätskontrolle wird eine c-Karte für einzelne Etiketten-/Glas-Fehler mit durchschnittlich c̄ = 4 Fehlern je Stichprobe bei Z = 3 (±3 σ) berechnet.',
    question: 'Wie hoch ist die obere Eingriffsgrenze OE = c̄ + Z·√c̄?',
    type: 'slider',
    min: 4,
    max: 16,
    step: 1,
    start: 8,
    answer: 10,
    tolerance: 0,
    unit: ' Fehler',
    explanation: 'OE = c̄ + 3·√c̄ = 4 + 3·√4 = 4 + 3·2 = 10 Fehler. Die untere Grenze wäre max(0, 4 − 6) = 0.'
  },
  {
    id: 'qual-12',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Warum müssen bei stetigen Prozessmerkmalen (z. B. Füllmenge) IMMER sowohl x̄-Karte als auch R-Karte überwacht werden?',
    options: [
      'Weil der Mittelwert stabil bleiben kann, während die Streuung (Spannweite) außer Kontrolle gerät – oder umgekehrt',
      'Weil beide Karten exakt dieselben Grenzen liefern und als Backup dienen',
      'Weil die R-Karte nur für diskrete Daten gilt',
      'Weil die x̄-Karte den Stichprobenumfang n ignoriert'
    ],
    correct: 0,
    explanation: 'Eine halbe Flasche zu voll und eine halb leer ergeben im Schnitt immer noch 205 ml – erst die R-Karte deckt die gestiegene Streuung auf!'
  },
  {
    id: 'qual-13',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Hinnerk-Cola prüft die Prozessfähigkeit seiner Abfüllanlage: UTG = 200 ml, OTG = 210 ml, σ = 1,66 ml und Mittelwert x̿ = 201,2 ml.',
    question: 'Cp beträgt 1,00, aber Cpk liegt nur bei 0,24. Was bedeutet dieses Ergebnis genau?',
    options: [
      'Die Streuung ist schmal genug (Cp = 1,0), aber der Prozess ist nicht zentriert – der Mittelwert liegt viel zu nah an der unteren Toleranzgrenze (200 ml)',
      'Der Prozess ist voll prozessfähig, weil Cp = 1,0 ausreicht',
      'Die Streuung ist doppelt so breit wie der Toleranzbereich',
      'Der Mittelwert liegt oberhalb der oberen Toleranzgrenze von 210 ml'
    ],
    correct: 0,
    explanation: 'Cp = (210−200)/(6·1,66) ≈ 1,00 prüft nur die Breite. Cpk = min((210−201,2)/4,98 ; (201,2−200)/4,98) = 0,24 deckt die starke Verschiebung Richtung 200 ml auf!'
  },
  {
    id: 'qual-14',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Ein perfekt zentrierter Prozess hat UTG = 94 mm, OTG = 106 mm, x̿ = 100 mm und Standardabweichung σ = 1,5 mm.',
    question: 'Wie groß ist das Prozesspotential Cp = (OTG − UTG) / (6·σ)?',
    type: 'slider',
    min: 0.5,
    max: 2.5,
    step: 0.05,
    start: 1.0,
    answer: 1.33,
    tolerance: 0.04,
    unit: '',
    explanation: 'Cp = (106 − 94) / (6 · 1,5) = 12 / 9 = 1,33. Da der Prozess exakt zentriert ist (x̿ = 100), gilt hier auch Cpk = 1,33!'
  },
  {
    id: 'qual-15',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Ergänze die Formel für das Prozesspotential Cp (bei ±3 σ Stabilitätsbereich).',
    question: 'Was steht im Nenner von Cp?',
    type: 'code_fill',
    codeBefore: 'Cp = (OTG − UTG) / ',
    codeAfter: '',
    options: ['6σ', '3σ', 'σ²', '1,5σ'],
    correct: 0,
    explanation: 'Die gesamte Prozessstreubreite von −3 σ bis +3 σ beträgt 6 σ (der Stabilitätsbereich). Bei Cpk steht jeweils die halbe Breite (3 σ) im Nenner.'
  },
  {
    id: 'qual-16',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Du liest die Standardtabelle der Formelsammlung für Regelkarten (±3 σ) ab.',
    question: 'Tippe in der Tabelle den Faktor A₂ für den Stichprobenumfang n = 4 an.',
    type: 'table_tap',
    headers: ['n', 'A₂', 'D₄', 'D₃'],
    rows: [
      ['2', '1,880', '3,268', '0'],
      ['3', '1,023', '2,574', '0'],
      ['4', '0,729', '2,282', '0'],
      ['5', '0,577', '2,115', '0']
    ],
    targetCells: ['2-1'],
    explanation: 'Bei n = 4 beträgt A₂ = 0,729 (und D₄ = 2,282, D₃ = 0). Je größer n, desto kleiner wird A₂ – die Eingriffsgrenzen der x̄-Karte werden enger.'
  },
  {
    id: 'qual-17',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Unter den sieben Qualitätswerkzeugen (Q7) sollst du im Hinnerk-Cola-Werk die wenigen Fehlerarten finden, die den Großteil des Ausschusses verursachen.',
    question: 'Welches der Q7-Werkzeuge ordnet Fehlerarten nach Häufigkeit (80/20-Prinzip)?',
    options: [
      'Pareto-Diagramm',
      'Flussdiagramm',
      'Korrelationsdiagramm',
      'Fehlersammelliste ohne Sortierung'
    ],
    correct: 0,
    explanation: 'Das Pareto-Diagramm sortiert Fehlerursachen absteigend nach Häufigkeit/Kosten und zeigt sofort die wichtigsten Hebel (z. B. Etikettenfehler).'
  },
  {
    id: 'qual-18',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Blitz-Check: Statistische Kontrolle vs. Prozessfähigkeit.',
    question: 'Wenn ein Prozess laut Regelkarte statistisch unter Kontrolle ist, hält er automatisch auch die vom Kunden vorgegebenen Toleranzgrenzen ein.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Statistische Kontrolle heißt nur „stabil, keine systematischen Ausreißer“. Ob die Streuung auch in die Toleranzgrenzen passt, prüft erst die Prozessfähigkeit (Cp / Cpk)!'
  },
  {
    id: 'qual-19',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Blitz-Check zum Prozessfähigkeitsindex Cpk.',
    question: 'Für jeden Prozess gilt mathematisch immer Cpk ≤ Cp (Gleichheit nur bei exakter Zentrierung in der Toleranzmitte).',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Sobald x̿ von der Mitte zwischen UTG und OTG abweicht, wird einer der beiden Abstände kleiner als (OTG − UTG)/2, sodass Cpk unter Cp fällt.'
  },
  {
    id: 'qual-20',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Blitz-Check zu Ishikawa (Ursache-Wirkungs-Diagramm).',
    question: 'Das Ursache-Wirkungs-Diagramm (Ishikawa / Fischgräte) strukturiert potenzielle Fehlerursachen typischerweise nach den 6M (Mensch, Maschine, Material, Methode, Messung, Milieu).',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Die 6M helfen im Analyse-Schritt des DMAIC-Zyklus, keine Ursachenkategorie zu übersehen.'
  },

  /* ========================================================================
     KAPITEL 7: BESTANDSMANAGEMENT (20 Fragen: inv-1 .. inv-20)
     ======================================================================== */
  {
    id: 'inv-1',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'MünsterRad bestellt Akkupacks mit Bedarf μ = 6.400/Jahr, fixen Bestellkosten K = 120 € und Lagerkostensatz h = 80 €/(Stück·Jahr).',
    question: 'Wie groß ist die optimale Bestellmenge x* = √(2·K·μ / h) (gerundet auf ganze Stück)?',
    type: 'slider',
    min: 80,
    max: 200,
    step: 1,
    start: 110,
    answer: 139,
    tolerance: 2,
    unit: ' Stk.',
    explanation: 'x* = √(2 · 120 · 6.400 / 80) = √(19.200) ≈ 138,56 ≈ 139 Akkus (Vorlesungsbeispiel NordCell!).'
  },
  {
    id: 'inv-2',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Im klassischen Bestellmengenmodell (EOQ / Andler) schneiden sich am Optimum x* genau zwei Kostenkurven.',
    question: 'Welche beiden Kostenbestandteile sind bei der optimalen Bestellmenge x* exakt gleich hoch?',
    options: [
      'Fixe Bestellkosten pro ZE (K·μ/x*) und Lagerhaltungskosten pro ZE (h·x*/2)',
      'Variable Einkaufskosten (c·μ) und Lagerhaltungskosten (h·x*/2)',
      'Fehlmengenkosten und Transportkosten',
      'Fixe Bestellkosten (K) und Einstandspreis (c)'
    ],
    correct: 0,
    explanation: 'Im EOQ-Optimum halten sich fixe Bestellkosten und Lagerhaltungskosten exakt die Waage (bei MünsterRad je ≈ 5.543 €/Jahr). Die variablen Kosten c·μ beeinflussen x* nicht!'
  },
  {
    id: 'inv-3',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Ergänze die Andlersche Losgrößenformel (EOQ) für die optimale Bestellmenge x*.',
    question: 'Welche Größe steht im Nenner unter der Wurzel?',
    type: 'code_fill',
    codeBefore: 'x* = √( 2 · K · μ / ',
    codeAfter: ' )',
    options: ['h', 'c', 'LT', 'σ'],
    correct: 0,
    explanation: 'Höhere Lagerhaltungskosten h verkleinern die optimale Losgröße x*; höhere fixe Bestellkosten K oder Nachfrage μ vergrößern sie.'
  },
  {
    id: 'inv-4',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Bei Eigenfertigung mit endlicher Produktionsrate ψ > μ wird die EOQ-Formel erweitert.',
    question: 'Wie verändert sich der Lagerkosten-Term in Z(x) gegenüber dem Basismodell?',
    type: 'code_fill',
    codeBefore: 'Lagerkosten = h · ',
    codeAfter: ' · (x / 2)',
    options: ['(1 − μ/ψ)', '(1 + μ/ψ)', '(ψ / μ)', '(1 − ψ/μ)'],
    correct: 0,
    explanation: 'Da während der Produktion bereits Ware abfließt, erreicht der Bestand nur das Maximum x·(1 − μ/ψ) statt x – der Durchschnittsbestand sinkt um den Faktor (1 − μ/ψ).'
  },
  {
    id: 'inv-5',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'MünsterRad bezieht Bremsen-Sets aus Taiwan: μ = 96 Sets/Woche, x* = 346 Sets (Zyklus T ≈ 3,61 Wo.), Lieferzeit LT = 12 Wochen (> T).',
    question: 'Wie viele Bestellungen n = ⌊LT / T⌋ sind im Moment der Auslösung noch unterwegs, und wie berechnet sich der physische Bestellpunkt s?',
    options: [
      'n = 3 Bestellungen unterwegs → physisch s = μ·LT − 3·x* ≈ 113 Sets (disponibel bleibt s = μ·LT = 1.152)',
      'n = 0 Bestellungen → physisch s = 1.152 Sets',
      'Die Lieferzeit halbiert automatisch die optimale Bestellmenge x*',
      'Bei LT > T darf im Bestellmengenmodell gar nicht bestellt werden'
    ],
    correct: 0,
    explanation: 'Bezogen auf den disponiblen Bestand gilt immer s = μ·LT. Für den physischen Bestand zieht man die n = ⌊12 / 3,61⌋ = 3 bereits laufenden Bestellungen ab.'
  },
  {
    id: 'inv-6',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Ordne die vier klassischen Lagerhaltungspolitiken ihrer Entscheidungsregel zu.',
    type: 'match',
    pairs: [
      ['(r, q)-Politik', 'Alle r Perioden feste Menge q bestellen'],
      ['(r, S)-Politik', 'Alle r Perioden bis zum Zielbestand S auffüllen'],
      ['(s, q)-Politik', 'Bei Erreichen von Meldebestand s feste Menge q bestellen'],
      ['(s, S)-Politik', 'Bei Erreichen von s bis zum Zielbestand S auffüllen']
    ],
    explanation: 'r steht für festes Prüf-/Bestellintervall (periodisch), s für Meldebestand (punktbezogen); q ist eine feste Menge, S ein Zielbestand.'
  },
  {
    id: 'inv-7',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Bei stochastischer Nachfrage Y_t ~ N(μ, σ) pro Woche und konstanter Lieferzeit LT = 4 Wochen beträgt σ = 25 Stück/Woche.',
    question: 'Wie groß ist die Standardabweichung der Nachfrage während der Lieferzeit σ_LT = σ · √LT?',
    type: 'slider',
    min: 20,
    max: 110,
    step: 5,
    start: 75,
    answer: 50,
    tolerance: 0,
    unit: ' Stk.',
    explanation: 'Unabhängige Varianzen addieren sich (4 · 25²), daher wächst die Standardabweichung nur mit √LT: σ_LT = 25 · √4 = 50 Stück (nicht 100!).'
  },
  {
    id: 'inv-8',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Im Bremsen-Set-Beispiel (α = 95 %, z = 1,645) steigt die Unsicherheit der Seefracht-Lieferzeit von σ_L = 0 auf σ_L = 2 Wochen.',
    question: 'Welche Formel berücksichtigt sowohl schwankende Nachfrage (σ) als auch unsichere Lieferzeit (σ_L)?',
    options: [
      'σ_LT = √( LT · σ² + μ² · σ_L² )',
      'σ_LT = LT · σ + μ · σ_L',
      'σ_LT = σ / √LT',
      'σ_LT = (σ + σ_L) / 2'
    ],
    correct: 0,
    explanation: 'Wegen μ²·σ_L² treibt Lieferzeitunsicherheit den Sicherheitsbestand extrem stark nach oben (bei MünsterRad fast eine Verdreifachung von 114 auf 336 Sets!).'
  },
  {
    id: 'inv-9',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Unterscheide den α-Servicegrad vom β-Servicegrad.',
    question: 'Welche Aussage beschreibt den Unterschied korrekt?',
    options: [
      'α misst die Wahrscheinlichkeit keines Fehlbestands je Zyklus (ereignisorientiert, unabhängig von x); β misst den direkt erfüllten Mengenanteil (Fill Rate, abhängig von x)',
      'α hängt stark von der Bestellmenge x ab; β ist unabhängig von x',
      'α wird über die Verlustfunktion L(z) berechnet; β einfach über Φ(z)',
      'Beide Servicegrade sind mathematisch immer identisch'
    ],
    correct: 0,
    explanation: 'α fragt „Wie oft geht das Lager leer?“ (α = Φ(z)), β fragt „Welcher Anteil der nachgefragten Menge wird sofort bedient?“ (β = 1 − E[F]/x).'
  },
  {
    id: 'inv-10',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Du klassifizierst Zukaufteile von MünsterRad in die 3×3 ABC/XYZ-Matrix (Wertanteil A/B/C × Vorhersagbarkeit X/Y/Z).',
    question: 'Tippe in der Matrix die Zelle für hochwertige, sehr gleichmäßig verbrauchte Teile an (z. B. Akkupack, Motor, Rahmen → bedarfssynchron / VMI).',
    type: 'matrix_tap',
    colHeaders: ['X (stabil)', 'Y (schwank.)', 'Z (sporad.)'],
    rowHeaders: ['A (hoch)', 'B (mittel)', 'C (niedrig)'],
    values: ['AX', 'AY', 'AZ', 'BX', 'BY', 'BZ', 'CX', 'CY', 'CZ'],
    targetIndices: [0],
    explanation: 'AX-Artikel haben hohen Wertanteil (A) und sehr gleichmäßigen Verbrauch (X, CV < 0,25) – ideal für bedarfssynchrone Beschaffung / VMI mit kleinem Sicherheitsbestand!'
  },
  {
    id: 'inv-11',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Warum setzt man bei günstigen C-Teilen oft einen HÖHEREN Servicegrad (z. B. 99 %) an als bei teuren A-Teilen (z. B. 95 %)?',
    options: [
      'Weil Sicherheitsbestand bei C-Teilen kaum Kapital bindet, ein einzelnes fehlendes C-Teil aber trotzdem die ganze Montage stoppen kann',
      'Weil C-Teile den höchsten Jahresverbrauchswert haben',
      'Weil man für A-Teile keinen Sicherheitsbestand berechnen darf',
      'Weil C-Teile immer nach dem Newsvendor-Modell bestellt werden'
    ],
    correct: 0,
    explanation: 'Ein paar Euro Puffer für Schrauben oder Bremsen verhindern teure Produktionsstillstände – bei teuren A-Teilen (Akku, Motor) ist Bestand dagegen extrem kapitalintensiv.'
  },
  {
    id: 'inv-12',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Zeitungsverkäufer (Newsvendor): Einkaufspreis c = 0,25 €, Verkaufspreis r = 1,00 €, Restwert v = 0,00 €.',
    question: 'Wie groß ist die Critical Ratio CR = c_u / (c_u + c_o) in Prozent?',
    type: 'slider',
    min: 10,
    max: 95,
    step: 5,
    start: 50,
    answer: 75,
    tolerance: 0,
    unit: ' %',
    explanation: 'Unterbestandskosten c_u = r − c = 0,75 €, Überbestandskosten c_o = c − v = 0,25 €. Damit CR = 0,75 / (0,75 + 0,25) = 0,75 = 75 %!'
  },
  {
    id: 'inv-13',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Ergänze die Optimalitätsbedingung (Critical Ratio) des Newsvendor-Modells.',
    question: 'Welcher Ausdruck steht im Nenner der Critical Ratio?',
    type: 'code_fill',
    codeBefore: 'F(S*) = CR = c_u / ( ',
    codeAfter: ' )',
    options: ['c_u + c_o', 'c_u − c_o', 'r + v', 'c_o · σ'],
    correct: 0,
    explanation: 'F(S*) = c_u / (c_u + c_o) balanciert die entgangene Marge bei Unterbestand (c_u = r − c) gegen den Verlust bei Überbestand (c_o = c − v).'
  },
  {
    id: 'inv-14',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Diskretes Newsvendor-Problem mit CR = 0,80. Du liest die kumulierte Verteilungsfunktion F(y) ab.',
    question: 'Tippe in der Tabelle die optimale Bestellmenge S* an (kleinstes S mit F(S) ≥ 0,80).',
    type: 'table_tap',
    headers: ['y', 'P(Y = y)', 'F(y)'],
    rows: [
      ['2', '20 %', '0,35'],
      ['3', '30 %', '0,65'],
      ['4', '20 %', '0,85'],
      ['5', '10 %', '0,95']
    ],
    targetCells: ['2-2'],
    explanation: 'F(3) = 0,65 < 0,80 ≤ F(4) = 0,85. Daher ist S* = 4 das kleinste S, das die Critical Ratio 0,80 erreicht oder übertrifft.'
  },
  {
    id: 'inv-15',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Bei der Lasto-Frühjahrs-Edition (MünsterRad) gilt c_u = 1.790 € (entgangene Marge) und c_o = 600 € (Abschlag im Herbst).',
    question: 'Liegt der optimale Newsvendor-Zielbestand S* über, unter oder genau auf dem Erwartungswert μ = 400 Räder?',
    options: [
      'Über μ (hier S* ≈ 454 Räder), weil ein fehlendes Rad fast dreimal teurer ist als ein übrig gebliebenes (CR ≈ 0,75 > 0,5)',
      'Unter μ, weil jedes nicht verkaufte Rad Lagerkosten verursacht',
      'Immer exakt gleich μ, unabhängig von Marge und Abschlag',
      'Gleich 0, weil die Nachfrage unsicher ist'
    ],
    correct: 0,
    explanation: 'Immer wenn c_u > c_o (CR > 0,5), ist z > 0 und damit S* = μ + z·σ größer als der Erwartungswert μ.'
  },
  {
    id: 'inv-16',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Risk-Pooling: Zwei unabhängige Standorte haben jeweils Standardabweichung σ₁ = 30 und σ₂ = 40 Stück.',
    question: 'Wie groß ist die gemeinsame Standardabweichung σ_ges = √(σ₁² + σ₂²) bei Zusammenlegung der Bestände?',
    type: 'slider',
    min: 30,
    max: 80,
    step: 2,
    start: 70,
    answer: 50,
    tolerance: 0,
    unit: ' Stk.',
    explanation: 'σ_ges = √(30² + 40²) = √(900 + 1.600) = √2.500 = 50 Stück – deutlich weniger als die Summe 30 + 40 = 70!'
  },
  {
    id: 'inv-17',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Vendor Managed Inventory (VMI) beschreibt eine moderne Zusammenarbeit zwischen Lieferant und Großkunde.',
    question: 'Bringe den operativen VMI-Kreislauf in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Kunde verkauft Ware an Endkunden',
      'Kunde sendet aktuelle Verkaufs- und Bestandsdaten an den Lieferanten',
      'Lieferant analysiert Daten und entscheidet eigenständig über den Nachschub',
      'Lieferant liefert Ware ins Kundenlager'
    ],
    explanation: 'Beim VMI gibt der Kunde Bestandsdaten frei und der Lieferant übernimmt Bestandsüberwachung und Nachschubentscheidung.'
  },
  {
    id: 'inv-18',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Blitz-Check zu Risk-Pooling.',
    question: 'Der Risk-Pooling-Effekt funktioniert umso besser, je stärker die Nachfragen der zusammengelegten Standorte perfekt positiv korreliert (r = +1) sind.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Bei perfekter positiver Korrelation (r = +1) schwanken beide Märkte im Gleichschritt und gleichen sich gar nicht aus (σ_ges = σ₁ + σ₂). Risk-Pooling braucht nicht vollständig positiv korrelierte Nachfragen.'
  },
  {
    id: 'inv-19',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Blitz-Check zur Klausur-FAQ (Bestellmengenmodell).',
    question: 'Wenn in der Klausur nach der „ganzzahligen kostenminimalen Bestellmenge“ gefragt ist, muss man die Kosten der auf- und abgerundeten Menge vergleichen (nicht blind runden).',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Weil Z(x) asymmetrisch ist, vergleicht man bei „ganzzahlig kostenminimal“ Z(⌊x*⌋) und Z(⌈x*⌉). Nur bei „ganzzahlig gerundet“ wird rein mathematisch gerundet.'
  },
  {
    id: 'inv-20',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Blitz-Check zu Lagerumschlag & Reichweite.',
    question: 'Die Reichweite eines Lagerbestands entspricht dem Kehrwert des Lagerumschlags (bei gleicher Zeiteinheit) und entspricht der Durchlaufzeit T aus Little’s Law.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Lagerumschlag = Verbrauch / Ī, Reichweite = Ī / Verbrauch = T = I / R.'
  },

  /* ========================================================================
     KAPITEL 8: PRODUKTIONSPLANUNG / PPS (20 Fragen: pps-1 .. pps-20)
     ======================================================================== */
  {
    id: 'pps-1',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Wiendahl beschreibt die vier zentralen Ziele der Produktionsplanung und -steuerung (PPS) als „Magisches Viereck“.',
    question: 'Welche vier Ziele bilden das magische Viereck der PPS?',
    options: [
      'Optimale Kapazitätsauslastung, minimale Kapitalbindung, geringe Durchlaufzeit, hohe Termintreue/Lieferbereitschaft',
      'Maximale Lagerbestände, maximale Überstunden, maximale Ausschussquote, minimale Qualität',
      'Nur Umsatz, Gewinn, Marktanteil und Aktienkurs',
      'Volume, Variety, Variation und Visibility'
    ],
    correct: 0,
    explanation: 'Diese vier Ziele stehen in Zielkonflikten (z. B. hohe Auslastung verlängert Durchlaufzeiten; niedrige Kapitalbindung senkt Lieferbereitschaft).'
  },
  {
    id: 'pps-2',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Der Planungsteil von MRP II verfeinert Produktionsentscheidungen stufenweise von der Marktsicht bis zu den Einzelteilen.',
    question: 'Bringe die fünf Planungsstufen von MRP II in die richtige Reihenfolge.',
    type: 'order',
    items: [
      'Primärbedarfsplanung (Markt-/Nachfragesicht)',
      'Aggregierte Planung (Produktgruppen- & Kostensicht)',
      'Produktionsprogrammplanung / MPS (Endprodukt- & Programmsicht)',
      'Grobkapazitätsplanung / RCCP (Kapazitäts-/Ressourcenprüfung)',
      'Materialbedarfsplanung / MRP (Baugruppen & Einzelteile)'
    ],
    explanation: 'Erst grob nach Produktgruppen und Kosten (Aggregiert), dann je Endprodukt (MPS), dann Kapazitäts-Check (RCCP) und schließlich Komponentenauflösung (MRP).'
  },
  {
    id: 'pps-3',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'MünsterRad nutzt hybride Primärbedarfsplanung (Maximum aus Prognose und Kundenaufträgen). Für März lautet die Prognose 300 Lasto, es liegen aber bereits 320 Kundenaufträge vor.',
    question: 'Tippe in der Tabelle den korrekten Primärbedarf für „Lasto“ im März an.',
    type: 'table_tap',
    headers: ['Lasto (März)', 'Menge [Stück]', 'Quelle'],
    rows: [
      ['Prognose', '300', 'Schätzung'],
      ['Kundenaufträge', '320', 'Fix'],
      ['Durchschnitt', '310', 'Mittelwert']
    ],
    targetCells: ['1-1'],
    explanation: 'Bei hybrider Primärbedarfsplanung gilt je Monat max(Prognose, Kundenaufträge) = max(300, 320) = 320 Räder. In nahen Monaten dominieren Aufträge, in fernen die Prognose.'
  },
  {
    id: 'pps-4',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Bei MünsterRad dauert ein aggregiertes „Rad“ im Plan 6 Stunden; ein Mitarbeiter arbeitet 150 Stunden im Monat.',
    question: 'Wie groß ist der Produktionskoeffizient PK = Produktionszeit / Arbeitszeit (in MA pro Rad)?',
    type: 'slider',
    min: 0.01,
    max: 0.10,
    step: 0.01,
    start: 0.06,
    answer: 0.04,
    tolerance: 0,
    unit: ' MA/Rad',
    explanation: 'PK = 6 Std. / 150 Std. = 0,04 MA je Rad (= 1/25 → ein Mitarbeiter fertigt genau 25 Räder im Monat).'
  },
  {
    id: 'pps-5',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Im Mai hat MünsterRad einen Netto-Produktionsbedarf von 640 Rädern bei PK = 0,04 MA/Rad.',
    question: 'Wie hoch ist der zugehörige Personalbedarf im Mai (in Vollzeitäquivalenten)?',
    type: 'slider',
    min: 18,
    max: 32,
    step: 0.2,
    start: 22,
    answer: 25.6,
    tolerance: 0.1,
    unit: ' MA',
    explanation: 'Personalbedarf = 640 × 0,04 = 25,6 MA (bzw. 640 / 25 = 25,6 MA). In der aggregierten Planung wird bewusst nicht monatlich gerundet!'
  },
  {
    id: 'pps-6',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Vergleiche die drei Ansätze der aggregierten Planung: Bedarfsverfolgung (Chase), Kapazitätsfixierung (Level) und LP-Optimierung.',
    question: 'Ordne jede Strategie ihrem typischen Kosten- und Verhaltensprofil zu.',
    type: 'match',
    pairs: [
      ['Bedarfsverfolgung (Chase)', 'Personal folgt dem Bedarf; kaum Lager, hohe H/F-Kosten'],
      ['Kapazitätsfixierung (Level)', 'Konstantes Personal; wenig H/F, hohe Lagerkosten'],
      ['Lineares Programm (LP)', 'Kostenminimaler Mischplan aus Personal, Lager & Vergabe'],
      ['Aggregation', 'Fassen zu Produktgruppen & Monaten senkt Planungsaufwand']
    ],
    explanation: 'Bei MünsterRad kostet Chase 466.000 €, Level 448.400 € und das LP-Optimum nur 440.400 €.'
  },
  {
    id: 'pps-7',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Bei der Kapazitätsfixierung (Level Strategy) über 4 Monate (kumulierter Nettobedarf: 280 / 870 / 1.510 / 2.230 Räder; 25 Räder je MA/Monat) suchst du die minimale konstante Belegschaft W.',
    question: 'Wie lautet die allgemeine Bedingung für W, damit in keinem Monat ein Fehlbestand entsteht?',
    options: [
      'W = max_t ( K_t / (25 · t) ) – der höchste kumulierte Quotient über alle Monate bestimmt W',
      'W = min_t ( K_t / (25 · t) ) – der kleinste Quotient reicht aus',
      'W = Bedarf im ersten Monat geteilt durch 25',
      'W = Gesamtlagerbestand geteilt durch 4'
    ],
    correct: 0,
    explanation: 'In jedem Monat t muss gelten 25·t·W ≥ K_t, also W ≥ K_t / (25·t). Bei MünsterRad ergibt das Maximum im Juni 2.230 / 100 = 22,3 MA.'
  },
  {
    id: 'pps-8',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Ergänze die Lagerbilanz-Nebenbedingung im Linearen Programm der aggregierten Planung.',
    question: 'Welche Größe wird am Ende abgezogen, um den Endbestand I_{t+1} zu erhalten?',
    type: 'code_fill',
    codeBefore: 'I_{t+1} = I_t + X_t + S_t − ',
    codeAfter: '',
    options: ['Y_t', 'W_t', 'H_t', 'PK'],
    correct: 0,
    explanation: 'Neuer Bestand = alter Bestand (I_t) + Eigenproduktion (X_t) + Fremdvergabe (S_t) − Primärbedarf (Y_t).'
  },
  {
    id: 'pps-9',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Ergänze die Personalbilanz-Nebenbedingung im Linearen Programm der aggregierten Planung.',
    question: 'Wie hängt die Belegschaft W_t mit Einstellungen H_t und Entlassungen F_t zusammen?',
    type: 'code_fill',
    codeBefore: 'W_t = W_{t−1} + ',
    codeAfter: ' − F_t',
    options: ['H_t', 'X_t', 'I_t', 'S_t'],
    correct: 0,
    explanation: 'Belegschaft in Periode t = Belegschaft der Vorperiode + Einstellungen (Hiring H_t) − Entlassungen (Firing F_t).'
  },
  {
    id: 'pps-10',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Bei der Disaggregation ins MPS für Mai hat das Modell „Lasto“: Primärbedarf 450, Anfangsbestand 0, geplanter Endbestand 28 Räder.',
    question: 'Wie viele Lasto-Räder legt der MPS für Mai zur Produktion fest?',
    type: 'slider',
    min: 420,
    max: 520,
    step: 2,
    start: 450,
    answer: 478,
    tolerance: 0,
    unit: ' Räder',
    explanation: 'Produktion (MPS) = Primärbedarf + Endbestand − Anfangsbestand = 450 + 28 − 0 = 478 Räder.'
  },
  {
    id: 'pps-11',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Im MPS werden 40 Lagerräder im Verhältnis 28,15 (Lasto) und 11,85 (Cargo Pro) auf ganze Räder aufgeteilt.',
    question: 'Warum nutzt man beim Disaggregieren „Runden nach dem größten Rest“ statt normalem kaufmännischem Runden?',
    options: [
      'Weil normales Runden die exakte Gesamtsumme verfehlen kann (z. B. 4 × 119,5 = 480 statt 478), während größter Rest die Summe garantiert erhält',
      'Weil es immer alle Werte auf null abrundet',
      'Weil beim größten Rest nur gerade Zahlen erlaubt sind',
      'Weil es die Lagerkosten halbiert'
    ],
    correct: 0,
    explanation: 'Man rundet zunächst ab (28 + 11 = 39) und vergibt das fehlende Rad an den größten Nachkomma-Rest (0,85 > 0,15 → 28 und 12, Summe exakt 40).'
  },
  {
    id: 'pps-12',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Im RCCP (Grobkapazitätsplanung) von MünsterRad siehst du das Ressourcenprofil der Schweißerei (Limit 1.500 Std./Monat).',
    question: 'Tippe in der Tabelle die Monate an, in denen die Schweißerei überlastet ist (negativer Saldo = Engpass).',
    type: 'table_tap',
    headers: ['Ressource', 'März', 'April', 'Mai', 'Juni'],
    rows: [
      ['Schweißerei Saldo', '+680', '0', '−62', '−38'],
      ['Montage Saldo', '+1.130', '+80', '+136', '+184']
    ],
    targetCells: ['0-3', '0-4'],
    explanation: 'Im Mai (−62 Std.) und Juni (−38 Std.) übersteigt der Schweißerei-Bedarf das technische Anlagenlimit von 1.500 Std./Monat – die Montage hat dagegen überall Puffer.'
  },
  {
    id: 'pps-13',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Um den Schweißerei-Engpass (−62 Std. im Mai, −38 Std. im Juni) zu lösen, vergleicht MünsterRad Zusatzschichten, Vorziehen in den März (+8.100 € Lager) und Fremdvergabe (+13.600 €).',
    question: 'Warum scheidet die Option „Zusatzschicht / Überstunden“ bei der Schweißerei aus?',
    options: [
      'Weil die Schweißanlage ein festes technisches Anlagenlimit von maximal 1.500 Std./Monat hat – unabhängig von zusätzlichen Mitarbeitern oder Schichten',
      'Weil im März keine freien Kapazitäten vorhanden sind',
      'Weil die Montage gar keine freien Stunden mehr hat',
      'Weil Überstunden teurer sind als eine neue Fabrik'
    ],
    correct: 0,
    explanation: 'Im Gegensatz zur personalgebundenen Montage ist die Schweißanlage technisch auf 1.500 Std./Monat begrenzt – Vorziehen von 34 Cargo Pro in den März ist mit +8.100 € die beste Lösung.'
  },
  {
    id: 'pps-14',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'In der Grobkapazitätsplanung (RCCP) gibt es drei Methoden zunehmender Genauigkeit.',
    question: 'Bringe die drei RCCP-Methoden von der gröbsten zur detailliertesten Methode in Reihenfolge.',
    type: 'order',
    items: [
      'Gesamtfaktoren (pauschale Durchschnittsstunden je aggregierter Einheit)',
      'Kapazitätsfaktoren (Endproduktmenge × Stunden je Ressource)',
      'Ressourcenprofil (zeitlich gegliedertes Belastungsprofil je Arbeitsgang & Ressourcengruppe)'
    ],
    explanation: 'Vom pauschalen Gesamtfaktor über produktspezifische Kapazitätsfaktoren bis zum zeitlich gegliederten Ressourcenprofil nimmt die Genauigkeit Schritt für Schritt zu.'
  },
  {
    id: 'pps-15',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'MünsterRad prüft im RCCP den Schweißerei-Bedarf für Mai: 478 Lasto (je 2 Std.) und 202 Cargo Pro (je 3 Std.).',
    question: 'Wie viele Schweißerei-Stunden erfordert das Mai-Programm insgesamt?',
    type: 'slider',
    min: 1300,
    max: 1700,
    step: 2,
    start: 1500,
    answer: 1562,
    tolerance: 4,
    unit: ' Std.',
    explanation: '478 × 2 + 202 × 3 = 956 + 606 = 1.562 Stunden – genau 62 Stunden über dem Anlagenlimit von 1.500 Stunden!'
  },
  {
    id: 'pps-16',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Wie grenzt sich die Rolle der Kapazität in der Aggregierten Planung von der Rolle im RCCP ab?',
    question: 'Wähle die präzise Aussage aus der Vorlesung.',
    options: [
      'In der Aggregierten Planung ist Kapazität eine Entscheidungsgröße; im RCCP ist sie eine Prüfgröße (prüft, entscheidet nicht)',
      'Im RCCP werden Mitarbeiter eingestellt und entlassen; in der Aggregierten Planung nie',
      'Beide Schritte planen auf der Ebene einzelner Schrauben und Liefertage',
      'RCCP findet immer vor der Primärbedarfsplanung statt'
    ],
    correct: 0,
    explanation: 'Die Aggregierte Planung bestimmt Personal/Kapazität je Monat. RCCP prüft anschließend die Machbarkeit des konkreten MPS und meldet Engpässe im Regelkreis zurück.'
  },
  {
    id: 'pps-17',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Ordne die vier Planungsbegriffe ihrer Leitfrage im Produktionsplanungsprozess zu.',
    type: 'match',
    pairs: [
      ['Primärbedarfsplanung', 'Welche Endprodukte fragt der Markt wann nach?'],
      ['Aggregierte Planung', 'Wie gleichen wir Bedarf mit Personal & Lager aus?'],
      ['MPS', 'Was produzieren wir wann je Endprodukt?'],
      ['RCCP', 'Sind die Mengen kapazitiv machbar?']
    ],
    explanation: 'Jede Stufe beantwortet eine klar abgegrenzte Leitfrage: Marktbedarf → Ressourcen-/Kostenplan → verbindliches Endproduktprogramm → Kapazitäts-Check.'
  },
  {
    id: 'pps-18',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Blitz-Check zur Primärbedarfsplanung.',
    question: 'Die Primärbedarfsplanung trifft bereits verbindliche Produktionsentscheidungen und führt einen vollständigen Kapazitätsabgleich durch.',
    type: 'tf',
    correctBool: false,
    explanation: 'Falsch! Die Primärbedarfsplanung nimmt rein die Marktsicht ein (Bruttobedarf an Endprodukten) – ohne Bestands- oder Kapazitätsabgleich.'
  },
  {
    id: 'pps-19',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Blitz-Check zum Sinn der Aggregation.',
    question: 'Durch die Aggregation einzelner Produkte zu einer Produktgruppe gleichen sich Prognosefehler teilweise aus (Risk Pooling) und der Planungsaufwand sinkt.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Genau wie bei zentralisierten Beständen glättet die Zusammenfassung zu Produktgruppen Einzelschwankungen und reduziert die Komplexität.'
  },
  {
    id: 'pps-20',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Blitz-Check zur Klausur-FAQ (Kapazitätsfixierung).',
    question: 'Wenn bei der Kapazitätsfixierung ein nötiger Vorproduktions-Lagerbestand berechnet wird, sollte eher aufgerundet statt abgerundet werden, damit kein Fehlbedarf entsteht.',
    type: 'tf',
    correctBool: true,
    explanation: 'Richtig! Laut FAQ-Dokument muss bei Unterkapazität genügend vorproduziert werden – Abrunden würde zu einem unzulässigen Fehlbedarf führen.'
  },

  /* ========================================================================
     KLAUSUR-VERTIEFUNG: 40 ZUSÄTZLICHE TUTORIUMS- & ALTKLAUSUR-AUFGABEN
     (5 pro Kapitel → insgesamt 200 Fragen, 25 pro Kapitel!)
     ======================================================================== */

  // --- Kap 1 Vertiefung (intro-21..25) ---
  {
    id: 'intro-21',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad erwirtschaftet in einer Woche einen Output-Wert von 90.000 €. Die bewerteten Inputs betragen 30.000 € Personal, 25.000 € Material und 5.000 € Energie.',
    question: 'Wie hoch ist die Mehrfaktorproduktivität (Output-Wert / Summe bewerteter Inputs)?',
    type: 'slider',
    min: 0.5,
    max: 3.0,
    step: 0.1,
    start: 1.0,
    answer: 1.5,
    tolerance: 0,
    unit: '',
    explanation: 'Summe der Inputs = 30.000 + 25.000 + 5.000 = 60.000 €. Mehrfaktorproduktivität = 90.000 / 60.000 = 1,50 € Output je Euro Input.'
  },
  {
    id: 'intro-22',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Im Transformationsmodell des Operations Managements werden Inputs in Outputs umgewandelt.',
    question: 'Welche Elemente gehören neben Inputs, Transformation und Outputs ausdrücklich zum Transformationsmodell?',
    options: [
      'Umweltfaktoren (z. B. Markt, Regulierung, Störungen) und Rückkopplung/Steuerung',
      'Ausschließlich der Aktienkurs an der Börse',
      'Nur interne Gehaltsabrechnungen ohne Kundenbezug',
      'Keine – ein Operations-System ist vollständig von seiner Umwelt isoliert'
    ],
    correct: 0,
    explanation: 'Das Transformationsmodell betont, dass reale Prozesse permanent äußeren Umweltfaktoren (Lieferengpässe, Nachfrageänderungen, Gesetze) ausgesetzt sind.'
  },
  {
    id: 'intro-23',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'Vergleiche die vier Organisationsstrukturen im Operations Management (Folie 26–27).',
    question: 'Ordne jede Organisationsform ihrem zentralen Vorteil zu.',
    type: 'match',
    pairs: [
      ['Funktionale Org.', 'Klare Linienverantwortung & hohe Skaleneffekte'],
      ['Divisionale Org.', 'Hohe Marktnähe & klare Ergebnisverantwortung je Sparte'],
      ['Matrixorganisation', 'Ressourcenoptimierung & Balance Standard vs. Flexibilität'],
      ['Wertstrom-/E2E-Org.', 'Starke Kundenzentrierung & kurze Durchlaufzeiten']
    ],
    explanation: 'Jede Struktur löst ein anderes Problem: Funktional spart Kosten, Divisional rückt nah an Märkte, Matrix teilt Ressourcen, E2E beschleunigt den Kundenwertstrom.'
  },
  {
    id: 'intro-24',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad bietet nach dem Kauf eines Lastenrads regelmäßige Inspektionen und Reparaturen an; gleichzeitig mieten Touristen Räder für einen Tagesausflug.',
    question: 'Wie werden diese beiden Services nach den Dienstleistungsarten korrekt eingeordnet?',
    options: [
      'Inspektion/Reparatur = produktbegleitend · Tagesverleih an Touristen = konsumorientiert',
      'Beide sind öffentliche Dienstleistungen',
      'Inspektion = unternehmensnah · Tagesverleih = Serienfertigung',
      'Inspektion = konsumorientiert · Tagesverleih = produktbegleitend'
    ],
    correct: 0,
    explanation: 'Produktbegleitende Services ergänzen ein physisches Gut (Wartung/Inspektion); konsumorientierte Services richten sich direkt an Endverbraucher (Tourismus/Verleih).'
  },
  {
    id: 'intro-25',
    topic: 'intro',
    image: './assets/compass-desk.jpg',
    scenario: 'MünsterRad muss im Alltag eng mit Marketing, Finanzen, Personal und IT zusammenarbeiten.',
    question: 'Warum ist die Schnittstelle zwischen Operations und Marketing/Vertrieb besonders kritisch?',
    options: [
      'Weil Vertriebsprognosen, Lieferzusagen und Produktvarianten direkt Kapazitäten, Bestände und Termintreue bestimmen',
      'Weil Operations allein über die Werbefarben der Website entscheidet',
      'Weil Marketing keine Informationen über Kundenwünsche besitzt',
      'Weil Vertrieb und Produktion in der Praxis nie Daten austauschen'
    ],
    correct: 0,
    explanation: 'Verspricht der Vertrieb Liefertermine oder Sondervarianten ohne Abstimmung mit den Kapazitäten im OM, drohen Engpässe, Überbestände oder Terminverzug.'
  },

  // --- Kap 2 Vertiefung (kausal-21..25) ---
  {
    id: 'kausal-21',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Tutoriums-Klassiker (AaseeJuice): Die lineare Regression lautet ŷ(x) = 1,0 + 0,05·x (Mitarbeiterbedarf in Abhängigkeit von x installierten Saftpressen).',
    question: 'Die Wartungsabteilung hat genau 5 Mitarbeiter (ŷ = 5). Für wie viele installierte Saftpressen x reicht diese Kapazität?',
    type: 'slider',
    min: 40,
    max: 120,
    step: 5,
    start: 60,
    answer: 80,
    tolerance: 0,
    unit: ' Pressen',
    explanation: 'Umkehrrechnung: 5 = 1,0 + 0,05·x ⇒ 4 = 0,05·x ⇒ x = 4 / 0,05 = 80 Saftpressen.'
  },
  {
    id: 'kausal-22',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du berechnest die Regressionssteigung b aus den Summenwerten für N = 4 Datenpunkte: Σx = 10, Σy = 20, Σx² = 30, Σ(x·y) = 60.',
    question: 'Wie groß ist b = (N·Σxy − Σx·Σy) / (N·Σx² − (Σx)²)?',
    type: 'slider',
    min: 0,
    max: 5,
    step: 0.5,
    start: 1,
    answer: 2,
    tolerance: 0,
    unit: '',
    explanation: 'Zähler: 4·60 − 10·20 = 240 − 200 = 40. Nenner: 4·30 − 10² = 120 − 100 = 20. Also b = 40 / 20 = 2,0!'
  },
  {
    id: 'kausal-23',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Du möchtest eine Potenzfunktion y = a · xᵇ per Linearisierung schätzen.',
    question: 'Welche drei Transformationen verlangt die Formelsammlung für die Potenzfunktion?',
    options: [
      'ỹ = ln(y), x̃ = ln(x) und ã = ln(a) → lineare Form ỹ = ã + b·x̃',
      'Nur ỹ = ln(y), während x unverändert bleibt',
      'Nur x̃ = 1/x, während y unverändert bleibt',
      'ỹ = e^y und x̃ = e^x'
    ],
    correct: 0,
    explanation: 'Aus y = a·xᵇ wird durch Logarithmieren beider Seiten ln(y) = ln(a) + b·ln(x). Am Ende muss a = e^ã rücktransformiert werden (b bleibt unverändert!).'
  },
  {
    id: 'kausal-24',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'Tutorium 1 (Marketingausgaben vs. Absatz): Eine lineare Regression sagt voraus, dass unendlich hohe Werbeausgaben den Absatz unbegrenzt linear steigern.',
    question: 'Welche kritische Schwäche der linearen Kausalprognose zeigt dieses Beispiel?',
    options: [
      'Extrapolation außerhalb des historischen Datenbereichs ignoriert Marktsättigung und abnehmende Grenzerträge',
      'Lineare Regression darf niemals mit Euro-Werten rechnen',
      'Der MSE kann bei Marketingdaten nicht berechnet werden',
      'Die Steigung b muss in der BWL immer negativ sein'
    ],
    correct: 0,
    explanation: 'Modelle gelten zuverlässig nur im beobachteten Bereich; bei sehr großen Werbebudgets flacht die Wirkung realistischerweise ab (z. B. logarithmischer Verlauf).'
  },
  {
    id: 'kausal-25',
    topic: 'forecast_kausal',
    image: './assets/drafting-curve.jpg',
    scenario: 'In der Klausur wird nach den 7 Eigenschaften guter Prognosen gefragt (Rechtzeitigkeit, Genauigkeit, Verlässlichkeit, zweckmäßige Einheiten, Dokumentation, Verständlichkeit, Wirtschaftlichkeit).',
    question: 'Was bedeutet „Verlässlichkeit“ im Unterschied zu „Genauigkeit“?',
    options: [
      'Verlässlichkeit heißt, dass die Methode unter gleichen Bedingungen konsistente Ergebnisse liefert (nicht sprunghaft schwankt)',
      'Verlässlichkeit heißt, dass der Prognosefehler immer exakt 0 ist',
      'Verlässlichkeit bedeutet, dass die Prognose in Euro statt in Stück erstellt wird',
      'Verlässlichkeit bedeutet, dass die Prognose kostenlos ist'
    ],
    correct: 0,
    explanation: 'Genauigkeit betrifft die Fehlerhöhe; Verlässlichkeit (Konsistenz) bedeutet, dass die Methode unter gleichen Bedingungen stabil und reproduzierbar arbeitet.'
  },

  // --- Kap 3 Vertiefung (ts-21..25) ---
  {
    id: 'ts-21',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Altklausur-Klassiker (WS 15/16 Aufgabe 1b): Ein gleitender Durchschnitt (oder SES) wird auf eine Nachfrage mit NEGATIVEM (fallendem) Trend angewendet.',
    question: 'Welcher systematische Fehler tritt dabei auf?',
    options: [
      'Die Prognose überschätzt die tatsächliche Nachfrage systematisch (liegt dauerhaft zu hoch)',
      'Die Prognose unterschätzt die Nachfrage systematisch',
      'Die Prognose trifft den fallenden Trend exakt ohne Verzögerung',
      'Das Tracking Signal bleibt zwingend exakt bei 0'
    ],
    correct: 0,
    explanation: 'Da MA und SES ältere, höhere Werte einbeziehen, hinken sie dem Abwärtstrend nach oben hinterher – die Prognose liegt systematisch über der Realität (positiver Bias)!'
  },
  {
    id: 'ts-22',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Doppelte Exponentielle Glättung (α = 0,1; β = 0,1): Gegeben sind a₁ = 7, b₁ = 2 und die neue Nachfrage y₂ = 19.',
    question: 'Wie groß ist das aktualisierte Niveau a₂ = α·y₂ + (1−α)·(a₁ + b₁)?',
    type: 'slider',
    min: 7,
    max: 15,
    step: 0.5,
    start: 9,
    answer: 10,
    tolerance: 0,
    unit: '',
    explanation: 'a₂ = 0,1·19 + 0,9·(7 + 2) = 1,9 + 8,1 = 10,0. Danach folgt b₂ = 0,1·(10 − 7) + 0,9·2 = 0,3 + 1,8 = 2,1!'
  },
  {
    id: 'ts-23',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Holt-Winters-Initialisierung (Eis-Beispiel): N = 2 Saisons mit je P = 2 Perioden. Die Saisonmittelwerte sind μ₁ = 78 und μ₂ = 118.',
    question: 'Wie groß ist die initiale Steigung b_init = (μ_N − μ₁) / ((N − 1)·P)?',
    type: 'slider',
    min: 5,
    max: 40,
    step: 1,
    start: 15,
    answer: 20,
    tolerance: 0,
    unit: '',
    explanation: 'b_init = (118 − 78) / ((2 − 1)·2) = 40 / 2 = 20 pro Periode. Danach a_init = μ₁ − ((P+1)/2)·b_init = 78 − 1,5·20 = 48!'
  },
  {
    id: 'ts-24',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'Tracking Signal Schrittrechnung (φ = 0,2): Vorher war SE₀ = 0 und SAE₀ = 10. In Periode 1 tritt der Fehler ε₁ = −20 auf.',
    question: 'Wie lauten SE₁ und SAE₁ (und damit TS₁ = SE₁ / SAE₁)?',
    options: [
      'SE₁ = −4, SAE₁ = 12 → TS₁ = −4 / 12 ≈ −0,33',
      'SE₁ = +4, SAE₁ = 12 → TS₁ = +0,33',
      'SE₁ = −20, SAE₁ = 20 → TS₁ = −1,00',
      'SE₁ = −4, SAE₁ = 4 → TS₁ = −1,00'
    ],
    correct: 0,
    explanation: 'SE₁ = 0,2·(−20) + 0,8·0 = −4. SAE₁ = 0,2·|−20| + 0,8·10 = 4 + 8 = 12. Damit TS₁ = −4 / 12 = −0,33.'
  },
  {
    id: 'ts-25',
    topic: 'forecast_ts',
    image: './assets/pendulum-clock.jpg',
    scenario: 'In zwei Perioden war die tatsächliche Nachfrage y₁ = 100 (Prognose 110 → |ε₁| = 10) und y₂ = 200 (Prognose 180 → |ε₂| = 20).',
    question: 'Wie groß ist der Mean Absolute Percentage Error (MAPE = (1/T)·Σ |ε_t| / y_t) in Prozent?',
    type: 'slider',
    min: 0,
    max: 30,
    step: 1,
    start: 15,
    answer: 10,
    tolerance: 0,
    unit: ' %',
    explanation: 'Periode 1: 10/100 = 10 %. Periode 2: 20/200 = 10 %. Durchschnitt: MAPE = (10 % + 10 %) / 2 = 10 %.'
  },

  // --- Kap 4 Vertiefung (proc-21..25) ---
  {
    id: 'proc-21',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Tutorium 4 (Dronex Akkufertigung): Ein Arbeitsschritt hat eine Belegungszeit von 55 Min/Auftrag und eine Maschinenverfügbarkeit von 90 % (0,90).',
    question: 'Wie berechnet sich die effektive Belegungszeit unter Berücksichtigung der Verfügbarkeit?',
    type: 'code_fill',
    codeBefore: 'Eff. Belegungszeit = 55 ',
    codeAfter: '  ≈ 61,11 Min',
    options: ['/ 0,90', '× 0,90', '+ 0,90', '− 10 %'],
    correct: 0,
    explanation: 'Ausfälle verlängern die effektive Zeit: t_eff = t / Verfügbarkeit = 55 / 0,90 = 61,11 Min (umgekehrt sinkt die Kapazität durch × 0,90).'
  },
  {
    id: 'proc-22',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Tutorium 3 (Dronex Rotorblätter): Ein Kunde bestellt 4.000 fehlerfreie Rotorblätter. Die kumulative Gutquote des Prozesses beträgt genau 80 % (0,80).',
    question: 'Wie viele Rotorblätter müssen brutto gestartet werden, damit 4.000 fehlerfreie herauskommen?',
    type: 'slider',
    min: 4000,
    max: 6000,
    step: 100,
    start: 4800,
    answer: 5000,
    tolerance: 0,
    unit: ' Stk.',
    explanation: 'Bruttomenge = Gutmenge / Gutquote = 4.000 / 0,80 = 5.000 Stück! (Häufige Klausurfalle: nicht 4.000 × 1,20 = 4.800 rechnen!)'
  },
  {
    id: 'proc-23',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'In der Druckerei betragen die jährlichen Fixkosten 120.000 €, die variablen Kosten 0,20 €/Broschüre und der Verkaufspreis 0,50 €/Broschüre.',
    question: 'Ab welcher jährlichen Absatzmenge (Break-Even-Menge) macht die Druckerei Gewinn?',
    type: 'slider',
    min: 100,
    max: 600,
    step: 20,
    start: 300,
    answer: 400,
    tolerance: 0,
    unit: ' Tsd.',
    explanation: 'Deckungsbeitrag je Stück = 0,50 − 0,20 = 0,30 €. Break-Even = 120.000 / 0,30 = 400.000 Broschüren (= 400 Tsd.).'
  },
  {
    id: 'proc-24',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Tutorium 4 Aufgabe 1f: Ein Prozess hat Taktzeit 60 Min, Zykluszeit 62 Min (also +2 Min Rückstand je Auftrag) und einen Lieferzeitpuffer von 40 Min zur Kundenzusage.',
    question: 'Ab dem wievielten Auftrag wird die zugesagte Lieferzeit überschritten?',
    type: 'slider',
    min: 5,
    max: 40,
    step: 1,
    start: 15,
    answer: 21,
    tolerance: 1,
    unit: '. Auftr.',
    explanation: 'Nach 40 / 2 = 20 Aufträgen ist der 40-Minuten-Puffer exakt aufgebraucht – ab Auftrag 21 (bzw. Grenze 20) reißt jeder weitere Termin!'
  },
  {
    id: 'proc-25',
    topic: 'process',
    image: './assets/workshop-gears.jpg',
    scenario: 'Ein Prozess besteht aus drei unabhängigen Schritten mit Gutquoten von 100 %, 90 % und 90 %.',
    question: 'Wie hoch ist der kumulative Anteil fehlerfreier Produkte am Prozessende?',
    type: 'slider',
    min: 70,
    max: 100,
    step: 1,
    start: 85,
    answer: 81,
    tolerance: 0,
    unit: ' %',
    explanation: 'Stufenquoten multiplizieren sich: 1,00 × 0,90 × 0,90 = 0,81 = 81 % (nicht 100 − 10 − 10 = 80 %!).'
  },

  // --- Kap 5 Vertiefung (queue-21..25) ---
  {
    id: 'queue-21',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Tutorium 4 Aufgabe 2a (Verpackungsstation): Ein Saugnapfroboter verpackt jeweils 8 Ersatzteile in 15 Sekunden.',
    question: 'Wie groß ist die Abfertigungsrate μ umgerechnet in Stück pro Minute?',
    type: 'slider',
    min: 16,
    max: 48,
    step: 2,
    start: 24,
    answer: 32,
    tolerance: 0,
    unit: ' Stk./Min',
    explanation: '60 Sekunden / 15 Sekunden = 4 Zyklen pro Minute ⇒ μ = 4 × 8 = 32 Stück/Minute! Einheiten-Umrechnung ist Pflicht vor jeder M/M/1-Formel.'
  },
  {
    id: 'queue-22',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'In einem M/M/1-System beträgt die Auslastung genau ρ = 0,50 (50 %).',
    question: 'Wie hoch ist die Wahrscheinlichkeit P(N ≥ 2), dass sich zwei oder mehr Kunden im System befinden (1 − P₀ − P₁ = ρ²)?',
    type: 'slider',
    min: 0,
    max: 75,
    step: 5,
    start: 50,
    answer: 25,
    tolerance: 0,
    unit: ' %',
    explanation: 'P₀ = 0,50, P₁ = 0,50·0,50 = 0,25. Damit P(N ≥ 2) = 1 − 0,50 − 0,25 = 0,25 = 25 % (Shortcut: ρ² = 0,5² = 25 %!).'
  },
  {
    id: 'queue-23',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Tutorium 4 Aufgabe 3e (LKW-Verladerampe): Ein neuer Gabelstapler senkt die mittlere Zahl LKW im System (LS) von 5 auf 2 LKW. Jeder LKW kostet 50 €/Std. Standzeit bei 8 Betriebsstunden/Tag.',
    question: 'Wie viel Euro spart der neue Gabelstapler täglich an LKW-Standkosten?',
    type: 'slider',
    min: 400,
    max: 2000,
    step: 100,
    start: 800,
    answer: 1200,
    tolerance: 0,
    unit: ' €/Tag',
    explanation: 'Ersparnis = ΔLS × Stundensatz × Betriebsstunden = (5 − 2) × 50 € × 8 h = 3 × 400 € = 1.200 €/Tag!'
  },
  {
    id: 'queue-24',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'VUT-Rechnung (Tutorium 4 Aufgabe 3f): c_A = 1, c_S = 0 (deterministische Bedienung), Auslastung ρ = 0,80 und mittlere Bedienzeit S = 10 Min.',
    question: 'Wie lang ist die erwartete Wartezeit WQ ≈ ((c_A² + c_S²)/2) · (ρ/(1−ρ)) · S?',
    type: 'slider',
    min: 5,
    max: 45,
    step: 5,
    start: 30,
    answer: 20,
    tolerance: 0,
    unit: ' Min',
    explanation: 'V = (1 + 0)/2 = 0,5 · U = 0,8/0,2 = 4 · T = 10 Min ⇒ WQ = 0,5 × 4 × 10 = 20 Minuten (halb so lang wie bei M/M/1 mit 40 Min!).'
  },
  {
    id: 'queue-25',
    topic: 'queue',
    image: './assets/marble-queue.jpg',
    scenario: 'Vergleiche eine gemeinsame Warteschlange vor 2 identischen Schaltern (M/M/2) mit zwei getrennten M/M/1-Schlangen bei gleicher Gesamtnachfrage.',
    question: 'Welcher Vorteil entsteht beim Zusammenlegen zu einer M/M/2-Warteschlange (Server-Pooling)?',
    options: [
      'Die mittlere Wartezeit sinkt deutlich, weil niemals ein Server leersteht, während vor dem anderen Kunden warten',
      'Die mittlere Wartezeit verdoppelt sich wegen der längeren sichtbaren Schlange',
      'Die Gesamtauslastung ρ steigt über 100 %',
      'Beide Varianten haben exakt dieselbe Wartezeit'
    ],
    correct: 0,
    explanation: 'Pooling verhindert unproduktiven Leerlauf bei gleichzeitigem Stau am Nachbarschalter – genau deshalb nutzen Flughäfen und Banken eine gemeinsame Schlange.'
  },

  // --- Kap 6 Vertiefung (qual-21..25) ---
  {
    id: 'qual-21',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Tutorium 6 (Regelkarten, n = 4 → A₂ = 0,729, D₄ = 2,282, D₃ = 0): Aus historischen Stichproben ergibt sich x̿ = 500,0 ml und mittlere Spannweite R̄ = 2,0 ml.',
    question: 'Wie hoch ist die obere Eingriffsgrenze OE_R = D₄ · R̄ der R-Karte?',
    type: 'slider',
    min: 2.0,
    max: 6.5,
    step: 0.05,
    start: 4.0,
    answer: 4.56,
    tolerance: 0.06,
    unit: ' ml',
    explanation: 'OE_R = D₄ · R̄ = 2,282 · 2,0 = 4,564 ≈ 4,56 ml (und UE_R = D₃ · R̄ = 0). Für die x̄-Karte gilt OE_x̄ = 500 + 0,729·2 = 501,46 ml.'
  },
  {
    id: 'qual-22',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Bei einer p-Karte (n = 100 Flaschen je Stichprobe) beträgt der mittlere Defektanteil p̄ = 0,04 (4 %). Du berechnest σ_p̄ = √(p̄(1 − p̄)/n) ≈ 0,0196 und Z = 3.',
    question: 'Welchen Wert hat die untere Eingriffsgrenze UE_p = max(0, p̄ − 3·σ_p̄)?',
    type: 'slider',
    min: -0.04,
    max: 0.04,
    step: 0.01,
    start: -0.02,
    answer: 0,
    tolerance: 0,
    unit: '',
    explanation: '0,04 − 3·0,0196 = −0,0188. Da ein Fehleranteil niemals negativ sein kann, wird die untere Eingriffsgrenze immer bei 0 abgeschnitten: UE_p = 0!'
  },
  {
    id: 'qual-23',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Alle Punkte deiner x̄-Regelkarte liegen zwar noch knapp innerhalb von OE und UE, aber 6 Punkte hintereinander kleben direkt nahe der oberen Eingriffsgrenze (Fall 4 in der Vorlesung).',
    question: 'Wie ist dieser Verlauf laut Qualitätskontrolle zu bewerten?',
    options: [
      'Auffälliges Muster (möglicherweise systematische Verschiebung) – Prozess beobachten und nach Ursachen suchen!',
      'Völlig unbedenklich, da kein einziger Punkt OE überschritten hat',
      'Man muss lediglich OE nach oben verschieben',
      'Die Stichprobengröße n sofort auf 1 senken'
    ],
    correct: 0,
    explanation: 'Bei den Fällen 3–5 (Häufung nahe UE/OE oder sprunghaftes Verhalten) darf man nicht abwarten, bis die Grenze gerissen wird – prozessspezifische Ursachensuche ist nötig!'
  },
  {
    id: 'qual-24',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'In der Fertigung werden 1.000 Platinen mit je 50 Lötstellen (= Fehlermöglichkeiten) geprüft; insgesamt treten 10 Lötfehler auf.',
    question: 'Wie hoch ist der DPMO-Wert = Fehler / (Einheiten × Möglichkeiten) × 10⁶?',
    type: 'slider',
    min: 50,
    max: 500,
    step: 50,
    start: 100,
    answer: 200,
    tolerance: 0,
    unit: ' DPMO',
    explanation: 'Fehlermöglichkeiten gesamt = 1.000 × 50 = 50.000. DPMO = (10 / 50.000) × 1.000.000 = 200 Fehler pro Million Möglichkeiten.'
  },
  {
    id: 'qual-25',
    topic: 'quality',
    image: './assets/glass-bottles.jpg',
    scenario: 'Vergleiche ISO 9001 und Total Quality Management (TQM) sowie Taguchis Qualitätsverlustfunktion.',
    question: 'Worin unterscheidet sich ISO 9001 grundlegend von TQM?',
    options: [
      'ISO 9001 definiert auditierbare, zertifizierbare Mindestanforderungen an QM-Systeme; TQM ist eine umfassende Führungsmethode unter Mitwirkung aller Mitglieder',
      'TQM ist eine gesetzliche Pflichtnorm mit externem Zertifikat; ISO 9001 nicht',
      'ISO 9001 schließt Kundenorientierung und Führung ausdrücklich aus',
      'Taguchi sagt, jeder Wert innerhalb der Toleranzgrenzen verursacht null Qualitätsverlust'
    ],
    correct: 0,
    explanation: 'ISO 9001 ist ein zertifizierbarer Standard (technisch-administrativ), TQM eine ganzheitliche Kultur. (Und Taguchi sagt: Jede Abweichung vom Sollwert erzeugt bereits Verlust!)'
  },

  // --- Kap 7 Vertiefung (inv-21..25) ---
  {
    id: 'inv-21',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Periodisches Bestandsmanagement MIT Lieferzeit (MünsterRad Laufradsätze): Zielbestand S = 360, aktueller physischer Bestand i_t = 120, noch unterwegs sind o_t = 140 Stück.',
    question: 'Wie groß ist die Bestellmenge x_t = S − ip_t (mit disponiblem Bestand ip_t = i_t + o_t)?',
    type: 'slider',
    min: 40,
    max: 260,
    step: 10,
    start: 240,
    answer: 100,
    tolerance: 0,
    unit: ' Stk.',
    explanation: 'Disponibler Bestand ip_t = 120 + 140 = 260. Bestellmenge x_t = 360 − 260 = 100 Stück! (Klausurfalle: Ausstehende Bestellungen o_t nie vergessen!)'
  },
  {
    id: 'inv-22',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Endliche Produktionsrate: Bedarf μ = 1.000/Jahr, Produktionsrate ψ = 2.000/Jahr (also 1 − μ/ψ = 0,5), Rüstkosten K = 200 €, Lagerkostensatz h = 8 €/(Stück·Jahr).',
    question: 'Wie groß ist die optimale Fertigungslosgröße x* = √(2·K·μ / (h·(1 − μ/ψ)))?',
    type: 'slider',
    min: 150,
    max: 450,
    step: 10,
    start: 220,
    answer: 316,
    tolerance: 6,
    unit: ' Stk.',
    explanation: 'x* = √(2·200·1.000 / (8·0,5)) = √(400.000 / 4) = √100.000 ≈ 316,2 Stück – größer als das Standard-EOQ (224), weil der Bestand langsamer anwächst!'
  },
  {
    id: 'inv-23',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Lineare Interpolation (FAQ-Pflichtstoff!): Deine Critical Ratio ist CR = 0,742. In der Tabelle steht F(0,6) = 0,7257 und F(0,7) = 0,7580.',
    question: 'Welchen interpolierten z-Wert ergibt z = 0,6 + 0,1 · (0,742 − 0,7257) / (0,7580 − 0,7257)?',
    type: 'slider',
    min: 0.60,
    max: 0.70,
    step: 0.01,
    start: 0.62,
    answer: 0.65,
    tolerance: 0.01,
    unit: '',
    explanation: '0,742 liegt fast genau in der Mitte zwischen 0,7257 und 0,7580: (0,0163 / 0,0323) ≈ 0,505 ⇒ z ≈ 0,60 + 0,05 = 0,65!'
  },
  {
    id: 'inv-24',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Newsvendor Gewinnrechnung (Zeitungsverkäufer): c_u = 0,75 €, c_o = 0,25 €, μ = 10, σ = 2, φ(z) = 0,32 (bei CR = 0,75).',
    question: 'Wie hoch sind die minimalen erwarteten Kosten Z(S*) = (c_u + c_o) · φ(z) · σ (in €)?',
    type: 'slider',
    min: 0.20,
    max: 1.20,
    step: 0.04,
    start: 0.40,
    answer: 0.64,
    tolerance: 0.04,
    unit: ' €',
    explanation: 'Z(S*) = (0,75 + 0,25) · 0,32 · 2 = 1,00 · 0,64 = 0,64 €. Der erwartete Gewinn ist dann Π(S*) = (r − c)·μ − Z(S*) = 7,50 − 0,64 = 6,86 €!'
  },
  {
    id: 'inv-25',
    topic: 'inventory',
    image: './assets/warehouse-crates.jpg',
    scenario: 'Für den β-Servicegrad (Fill Rate = 99 %, Bestellmenge x = 350, σ_LT = 70) suchst du zuerst den Wert der Standard-Verlustfunktion L(z).',
    question: 'Welche Formel liefert den gesuchten Tabellenwert L(z)?',
    type: 'code_fill',
    codeBefore: 'L(z) = ',
    codeAfter: ' / σ_LT   (= 0,05)',
    options: ['(1 − β) · x', 'β · x', '(1 − α) · μ', 'z · σ_LT'],
    correct: 0,
    explanation: 'Aus β = 1 − (σ_LT·L(z))/x folgt durch Umstellen direkt L(z) = (1 − β)·x / σ_LT = 0,01 · 350 / 70 = 0,05. Danach z aus der L(z)-Tabelle ablesen!'
  },

  // --- Kap 8 Vertiefung (pps-21..25) ---
  {
    id: 'pps-21',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Aggregation bei MünsterRad: 70 % des Primärbedarfs entfallen auf Lasto (5 Std./Rad) und 30 % auf Cargo Pro (8 Std./Rad).',
    question: 'Wie groß ist die gewichtete durchschnittliche Produktionszeit je aggregiertem Rad?',
    type: 'slider',
    min: 5.0,
    max: 8.0,
    step: 0.1,
    start: 6.5,
    answer: 5.9,
    tolerance: 0.1,
    unit: ' Std.',
    explanation: 'Gewichteter Durchschnitt = 0,70 · 5 + 0,30 · 8 = 3,5 + 2,4 = 5,9 Stunden je Rad (MünsterRad rundet als Planungswert auf 6 Std.).'
  },
  {
    id: 'pps-22',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'MünsterRad hat im März einen Primärbedarf von 460 Rädern und einen Anfangsbestand von 180 Rädern; Ende Juni beträgt der Primärbedarf 540 Räder und es soll ein Zielbestand von 180 Rädern aufgebaut sein.',
    question: 'Wie hoch ist der Netto-Produktionsbedarf im März und im Juni?',
    options: [
      'März: 460 − 180 = 280 Räder · Juni: 540 + 180 = 720 Räder',
      'März: 460 + 180 = 640 Räder · Juni: 540 − 180 = 360 Räder',
      'In beiden Monaten unverändert 460 und 540 Räder',
      'März: 180 Räder · Juni: 180 Räder'
    ],
    correct: 0,
    explanation: 'Anfangsbestand reduziert den ersten Nettobedarf (460 − 180 = 280), Zielbestand erhöht den letzten Nettobedarf (540 + 180 = 720).'
  },
  {
    id: 'pps-23',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Tutorium 9 (Aggregierte Planung): Bei MünsterRad ergeben sich Personalbedarfe von 11,2 MA, 23,6 MA, 25,6 MA und 28,8 MA.',
    question: 'Warum werden diese Personalbedarfe in der aggregierten Planung NICHT auf ganze Mitarbeiter gerundet?',
    options: [
      'Weil Bruchteile Vollzeitäquivalente (Teilzeit/Überstunden/Zeitarbeit) abbilden und monatliches Runden sich aufsummieren und den Strategienvergleich verfälschen würde',
      'Weil Mitarbeiter in der Praxis immer halbiert werden können',
      'Weil das LP nur Dezimalzahlen mit genau einer Nachkommastelle zulässt',
      'Weil sonst die Lagerkosten gleich null werden'
    ],
    correct: 0,
    explanation: 'Erst in der operativen Personaleinsatzplanung entstehen ganze Köpfe – in der aggregierten Planung vergleicht man sauber mit Vollzeitäquivalenten.'
  },
  {
    id: 'pps-24',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'MPS Wochen-Disaggregation: Im Mai sollen 478 Lasto-Räder gleichmäßig auf 4 Wochen verteilt werden (478 / 4 = 119,5 Räder/Woche).',
    question: 'Wie lautet die exakte Wochenverteilung nach dem Verfahren „Runden nach dem größten Rest“?',
    options: [
      '120, 120, 119, 119 Räder (Summe exakt 478)',
      '120, 120, 120, 120 Räder (Summe 480)',
      '119, 119, 119, 119 Räder (Summe 476)',
      '478, 0, 0, 0 Räder'
    ],
    correct: 0,
    explanation: 'Alle vier Wochen werden auf 119 abgerundet (Summe 476); die 2 fehlenden Räder gehen an die ersten zwei Wochen → 120, 120, 119, 119 (exakt 478!).'
  },
  {
    id: 'pps-25',
    topic: 'prodplan',
    image: './assets/blueprint-blocks.jpg',
    scenario: 'RCCP-Entscheidung (MünsterRad): Um 34 Cargo Pro aus dem Engpass Mai/Juni herauszunehmen, kostet Fremdvergabe 400 €/Rad, während Vorziehen in den März insgesamt 81 Rad-Monate Lager à 100 € verursacht.',
    question: 'Wie viel Euro spart MünsterRad durch das Vorziehen im Vergleich zur Fremdvergabe?',
    type: 'slider',
    min: 1000,
    max: 10000,
    step: 500,
    start: 4000,
    answer: 5500,
    tolerance: 0,
    unit: ' €',
    explanation: 'Fremdvergabe: 34 × 400 € = 13.600 €. Vorziehen: 81 × 100 € = 8.100 €. Ersparnis: 13.600 − 8.100 = 5.500 €!'
  },

  /* ========================================================================
     SANFTER EINSTIEG: 48 LEICHTE VERSTÄNDNIS- & ALLTAGSFRAGEN (OHNE SCHWERE FORMELN)
     6 pro Kapitel → insgesamt 248 Fragen! Perfekt zum Reinkommen!
     ======================================================================== */

  // --- Kap 1 Einstieg (intro-e1..e6) ---
  {
    id: 'intro-e1',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Stell dir eine kleine Bäckerei vor: Mehl, Wasser, Ofen und Bäcker werden eingesetzt, damit morgens frische Brötchen über die Theke gehen.',
    question: 'Was genau nennt man im Operations Management „Transformation“?',
    options: [
      'Den eigentlichen Prozess, der aus Inputs (Zutaten, Arbeit, Ofen) den Output (frische Brötchen) macht',
      'Nur das Zählen der Kasse am Abend',
      'Die Gestaltung des Logos auf der Brötchentüte',
      'Das Warten der Kunden vor der Tür'
    ],
    correct: 0,
    explanation: 'Jedes Operations-System folgt dem einfachen Prinzip Input → Transformation → Output: Ressourcen werden durch Prozesse in Produkte oder Services verwandelt.'
  },
  {
    id: 'intro-e2',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Eine Fahrradwerkstatt möchte ab morgen extrem günstig sein UND gleichzeitig jede noch so ausgefallene Sonderanfertigung am selben Tag liefern.',
    question: 'Warum spricht man hier im OM von einem „Trade-off“?',
    options: [
      'Weil sich zwei Ziele gegenseitig im Weg stehen: Maximale Sonderwünsche und Tempo machen die Herstellung meist teurer',
      'Weil Kunden sich zwischen zwei Fahrradfarben entscheiden müssen',
      'Weil Mitarbeiter ihre Schichten tauschen',
      'Weil die Werkstatt alte Räder gegen neue eintauscht'
    ],
    correct: 0,
    explanation: 'Trade-off heißt Zielkonflikt: Man kann nicht alle Leistungsziele gleichzeitig auf 100 % drehen, sondern muss bewusst Schwerpunkte setzen.'
  },
  {
    id: 'intro-e3',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Letzte Woche hat ein Team in 40 Arbeitsstunden 20 Fahrräder montiert. Diese Woche schafft dasselbe Team in denselben 40 Stunden schon 24 Fahrräder.',
    question: 'Was ist ganz ohne Taschenrechner offensichtlich mit der Produktivität passiert?',
    options: [
      'Die Produktivität ist gestiegen, weil mit dem gleichen Aufwand mehr Ergebnis entstanden ist',
      'Die Produktivität ist gesunken, weil mehr Räder gebaut wurden',
      'Die Produktivität ist gleich geblieben, weil die Stunden gleich waren',
      'Produktivität hat nichts mit Arbeit und Ergebnis zu tun'
    ],
    correct: 0,
    explanation: 'Produktivität fragt ganz simpel: „Wie viel Output bekomme ich pro eingesetztem Input?“ Mehr Ergebnis bei gleichem Aufwand = höhere Produktivität!'
  },
  {
    id: 'intro-e4',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Vergleiche einen Friseurbesuch mit dem Kauf einer Trinkflasche im Supermarkt.',
    question: 'Warum kann ein Friseursalon keine „fertigen Haarschnitte auf Vorrat ins Lager legen“?',
    options: [
      'Weil eine Dienstleistung nicht greifbar ist und erst entsteht, wenn der Kunde direkt auf dem Stuhl sitzt',
      'Weil Lagerregale für Friseure gesetzlich verboten sind',
      'Weil Haarschnitte immer billiger sind als Trinkflaschen',
      'Weil Friseure nur im Großhandel arbeiten'
    ],
    correct: 0,
    explanation: 'Genau das ist der Kernunterschied: Sachgüter sind lagerfähig, Dienstleistungen entstehen dagegen gleichzeitig mit dem Konsum am Kunden.'
  },
  {
    id: 'intro-e5',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'In einer offenen Showküche schauen die Gäste dem Koch direkt über die Schulter. In einer Konservenfabrik sehen Kunden die Produktion dagegen nie.',
    question: 'Welche der „4 V“ beschreibt genau diesen Unterschied?',
    options: [
      'Visibility (Sichtbarkeit des Prozesses für den Kunden)',
      'Volume (Produktionsmenge)',
      'Variety (Produktvielfalt)',
      'Variation (Nachfrageschwankung)'
    ],
    correct: 0,
    explanation: 'Hohe Visibility bedeutet: Der Kunde erlebt den Prozess live mit – Freundlichkeit, Sauberkeit und kurze Wartezeiten zählen sofort.'
  },
  {
    id: 'intro-e6',
    topic: 'intro',
    easy: true,
    image: './assets/compass-desk.jpg',
    scenario: 'Ein Schiff bleibt im Suezkanal stecken und blockiert eine Woche lang Lieferungen aus Asien. Firmen mit Alternativlieferanten produzieren trotzdem weiter.',
    question: 'Wie nennt man diese Widerstandsfähigkeit einer Lieferkette gegen unerwartete Störungen?',
    options: [
      'Resilienz',
      'Standardisierung',
      'Massenfertigung',
      'Lineare Regression'
    ],
    correct: 0,
    explanation: 'Resilienz bedeutet, dass ein Unternehmen Störungen abfedern und schnell handlungsfähig bleiben kann – heute ein zentrales Ziel im OM.'
  },

  // --- Kap 2 Einstieg (kausal-e1..e6) ---
  {
    id: 'kausal-e1',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Bevor MünsterRad im Frühling Mitarbeiter einteilt und Fahrradteile bestellt, schätzt das Team, wie viele Räder die Kunden vermutlich kaufen werden.',
    question: 'Wie nennt man diese Abschätzung der zukünftigen Kundennachfrage?',
    options: [
      'Nachfrageprognose',
      'Qualitätskontrolle',
      'Warteschlangenanalyse',
      'Maschinenbelegung'
    ],
    correct: 0,
    explanation: 'Die Nachfrageprognose ist der Startpunkt fast jeder Planung im Unternehmen – ohne grobe Vorstellung vom Bedarf weiß niemand, wie viel bestellt oder gebaut werden soll.'
  },
  {
    id: 'kausal-e2',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Eine Eisdiele bemerkt: Immer wenn die Außentemperatur steigt, verkauft sie spürbar mehr Eis.',
    question: 'Warum passt hier eine „Kausalprognose“ statt bloßem Raten?',
    options: [
      'Weil es einen klaren Ursache-Wirkungs-Zusammenhang zwischen einer bekannten Größe (Temperatur) und dem Eisverkauf gibt',
      'Weil Eis das ganze Jahr exakt gleich oft gekauft wird',
      'Weil man dafür überhaupt keine Daten braucht',
      'Weil die Temperatur vom Eisverkauf verursacht wird'
    ],
    correct: 0,
    explanation: 'Kausalprognosen nutzen bekannte Einflussfaktoren (Ursachen wie Wetter, Serverzahl, Werbebudget), um die Nachfrage (Wirkung) vorherzusagen.'
  },
  {
    id: 'kausal-e3',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Du möchtest abschätzen, wie gut sich eine komplett neue, noch nie dagewesene Datenbrille in fünf Jahren verkaufen wird. Alte Verkaufszahlen gibt es nicht.',
    question: 'Welcher Prognose-Weg hilft dir in so einer Situation weiter?',
    options: [
      'Qualitative Verfahren (z. B. Expertenrunden oder Delphi-Methode), weil noch keine Vergangenheitsdaten existieren',
      'Ein gleitender Durchschnitt über die letzten 10 Jahre',
      'Einfach null schätzen, weil es keine Tabellen gibt',
      'Eine Regelkarte für Flaschenfüllstände'
    ],
    correct: 0,
    explanation: 'Wenn Vergangenheitsdaten fehlen (neue Technologien/Produkte), bündelt man menschliches Fachwissen über qualitative Verfahren.'
  },
  {
    id: 'kausal-e4',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Du malst Verkaufspunkte auf ein Blatt Papier (x = Werbebudget, y = Verkäufe) und möchtest eine gerade Linie möglichst passend hindurchlegen.',
    question: 'Was ist bildlich gesprochen das Ziel der linearen Regression?',
    options: [
      'Die Gerade so zu legen, dass die Abstände der Punkte zur Linie insgesamt möglichst klein sind',
      'Eine Zickzacklinie zu malen, die jeden Punkt einzeln verbindet',
      'Die Linie möglichst weit weg von allen Punkten zu platzieren',
      'Nur den allerersten und allerletzten Punkt zu betrachten'
    ],
    correct: 0,
    explanation: 'Genau das machen die Formeln für a und b: Sie finden die eine gerade Linie, die im Mittel am nächsten an allen Datenpunkten liegt (kleinster MSE).'
  },
  {
    id: 'kausal-e5',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'Deine Datenpunkte bilden auf dem Papier keine Gerade, sondern eine deutlich gebogene Kurve (z. B. stark ansteigendes Wachstum).',
    question: 'Was ist die Grundidee hinter dem Fachwort „Linearisierung“?',
    options: [
      'Man rechnet die Zahlen mit einem Trick (z. B. Logarithmus) so um, dass aus der krummen Kurve wieder eine gerade Linie wird',
      'Man löscht alle gebogenen Punkte einfach aus der Tabelle',
      'Man zeichnet die Kurve mit einem breiteren Stift nach',
      'Man fragt stattdessen den Vertrieb nach seiner Bauchmeinung'
    ],
    correct: 0,
    explanation: 'Weil wir Geraden super leicht berechnen können, biegt die Linearisierung krumme Kurven kurzzeitig gerade, schätzt a und b und rechnet am Ende wieder zurück.'
  },
  {
    id: 'kausal-e6',
    topic: 'forecast_kausal',
    easy: true,
    image: './assets/drafting-curve.jpg',
    scenario: 'In einer Expertenrunde sitzt ein sehr lauter, dominanter Chef – alle anderen trauen sich kaum, ihm zu widersprechen.',
    question: 'Welche qualitative Methode löst genau dieses Problem durch anonyme Fragebögen in mehreren Runden?',
    options: [
      'Die Delphi-Methode',
      'Die offene Vertriebsschätzung',
      'Der gleitende Durchschnitt',
      'Die lineare Regression'
    ],
    correct: 0,
    explanation: 'Bei der Delphi-Methode antworten Experten anonym und bekommen in mehreren Runden die Gruppenmeinung zurückgespiegelt – so dominiert niemand die Runde.'
  },

  // --- Kap 3 Einstieg (ts-e1..e6) ---
  {
    id: 'ts-e1',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Ein Supermarkt schreibt zwölf Monate lang jeden Monat auf, wie viele Flaschen Shampoo verkauft wurden: 120, 118, 125, 119, …',
    question: 'Wie nennt man so eine zeitlich geordnete Liste von Vergangenheitswerten?',
    options: [
      'Eine Zeitreihe',
      'Eine Stückliste',
      'Eine Regelkarte',
      'Eine Matrixorganisation'
    ],
    correct: 0,
    explanation: 'Zeitreihenprognosen schauen einfach in die eigene Vergangenheit (Monat für Monat) und schreiben das erkannte Muster in die Zukunft fort.'
  },
  {
    id: 'ts-e2',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Jedes Jahr im Dezember verkauft ein Spielzeugladen dreimal so viele Geschenke wie im Februar – und das Jahr für Jahr aufs Neue.',
    question: 'Welches Muster siehst du in dieser Nachfrage?',
    options: [
      'Saisonalität (ein regelmäßig wiederkehrendes Auf und Ab)',
      'Konstantes Niveau ohne Schwankung',
      'Einen reinen Abwärtstrend',
      'Einen strukturellen Prognosefehler'
    ],
    correct: 0,
    explanation: 'Saisonalität bedeutet: Ein Muster wiederholt sich in festen Abständen (z. B. Sommer/Winter, Weihnachten, Wochenende). Dafür braucht man Holt-Winters!'
  },
  {
    id: 'ts-e3',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Du möchtest den Absatz für nächsten Monat ganz simpel schätzen, indem du einfach den Durchschnitt der letzten drei Monate bildest.',
    question: 'Wie heißt dieses einfachste Zeitreihenverfahren?',
    options: [
      'Gleitender Durchschnitt (Moving Average)',
      'Dreifache Exponentielle Glättung',
      'Lineare Regression',
      'Newsvendor-Modell'
    ],
    correct: 0,
    explanation: 'Der gleitende Durchschnitt mittelt einfach die letzten T Werte gleich stark – und rutscht jeden Monat ein Stück weiter.'
  },
  {
    id: 'ts-e4',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Warum nutzen viele Firmen statt dem normalen Durchschnitt lieber die „Exponentielle Glättung“?',
    question: 'Was ist die einfache Grundidee dahinter?',
    options: [
      'Aktuelle Verkäufe von gestern sind meist aussagekräftiger als uralte Zahlen von vor einem Jahr – deshalb bekommen neuere Werte mehr Gewicht',
      'Ältere Zahlen bekommen immer mehr Gewicht als neue Zahlen',
      'Man schätzt grundsätzlich immer das Doppelte vom Vorjahr',
      'Man braucht dafür überhaupt keine historischen Daten'
    ],
    correct: 0,
    explanation: 'Bei der exponentiellen Glättung zählt das Neueste am meisten, und je weiter ein Monat zurückliegt, desto kleiner wird sein Einfluss (gesteuert über α).'
  },
  {
    id: 'ts-e5',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Du hast für diese Woche 100 verkaufte Pizzen vorhergesagt – tatsächlich wurden aber 115 Pizzen verkauft.',
    question: 'Wie nennt man diese Abweichung zwischen deiner Prognose und der echten Nachfrage?',
    options: [
      'Prognosefehler (ε)',
      'Bestellpunkt',
      'Auslastung',
      'Taktzeit'
    ],
    correct: 0,
    explanation: 'Der Prognosefehler misst, wie weit Schätzung und Realität auseinanderlagen. Aus vielen Fehlern baut man Maße wie MAD, MSE oder MAPE.'
  },
  {
    id: 'ts-e6',
    topic: 'forecast_ts',
    easy: true,
    image: './assets/pendulum-clock.jpg',
    scenario: 'Stell dir das „Tracking Signal“ wie eine kleine Warnlampe im Cockpit deiner Prognose-Software vor.',
    question: 'Wovor warnt diese Lampe, wenn sie plötzlich rot aufleuchtet?',
    options: [
      'Dass deine Prognose nicht nur zufällig wackelt, sondern dauerhaft systematisch in eine Richtung daneben liegt (z. B. Nachfrage-Sprung)',
      'Dass alle Kunden pünktlich bezahlt haben',
      'Dass die Prognose ab sofort perfekt genau ist',
      'Dass im Lager zu viel Platz frei ist'
    ],
    correct: 0,
    explanation: 'Mal etwas zu hoch, mal etwas zu tief ist normal. Liegt man aber ständig daneben (wie bei Toilettenpapier 2020), schlägt das Tracking Signal Alarm!'
  },

  // --- Kap 4 Einstieg (proc-e1..e6) ---
  {
    id: 'proc-e1',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'In einer Pizzeria dauert Teig belegen 2 Minuten, der Ofen braucht 8 Minuten und das Einpacken 1 Minute.',
    question: 'Welcher Schritt ist hier ganz intuitiv der „Engpass“ (Bottleneck) der Pizzeria?',
    options: [
      'Der Ofen (8 Minuten), weil er am längsten dauert und das Gesamttempo begrenzt',
      'Das Einpacken (1 Minute), weil es am schnellsten geht',
      'Der Teig (2 Minuten), weil er ganz am Anfang steht',
      'Es gibt keinen Engpass, solange ein Ofen vorhanden ist'
    ],
    correct: 0,
    explanation: 'Genau wie der enge Hals einer Flasche bestimmt immer der langsamste Schritt (die längste Belegungszeit), wie viele Pizzen pro Stunde insgesamt rausgehen.'
  },
  {
    id: 'proc-e2',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'In der Druckerei muss die Druckmaschine vor einem neuen Broschüren-Auftrag 10 Minuten lang umgebaut und eingestellt werden, bevor die erste Seite gedruckt wird.',
    question: 'Wie nennt man diese Vorbereitungszeit vor der eigentlichen Bearbeitung?',
    options: [
      'Rüstzeit',
      'Transportzeit',
      'Taktzeit',
      'Wartezeit beim Kunden'
    ],
    correct: 0,
    explanation: 'Belegungszeit = Rüstzeit + Bearbeitungszeit. Weniger Rüstzeit am Engpass (z. B. durch schnelles Umrüsten) schenkt sofort wertvolle Kapazität!'
  },
  {
    id: 'proc-e3',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'Du bestellst eine Pizza: Sie braucht 15 Minuten in der Küche und anschließend fährt der Lieferbote 20 Minuten zu deiner Wohnung.',
    question: 'Was ist hier die Durchlaufzeit und was ist die Lieferzeit?',
    options: [
      'Durchlaufzeit = 15 Min (reine Herstellung) · Lieferzeit = 35 Min (inkl. Lieferung bis zu dir)',
      'Durchlaufzeit = 35 Min · Lieferzeit = 15 Min',
      'Beide betragen genau 20 Minuten',
      'Durchlaufzeit zählt nur die Fahrtzeit des Boten'
    ],
    correct: 0,
    explanation: 'Merke dir ganz einfach: Durchlaufzeit = Zeit durch die Produktion; Lieferzeit = alles zusammen bis zur Übergabe beim Kunden.'
  },
  {
    id: 'proc-e4',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'In deiner Pizzeria schafft der Teig-Mitarbeiter jetzt plötzlich 100 Pizzen pro Stunde statt 30 – aber der kleine Ofen schafft weiterhin nur 7 Pizzen pro Stunde.',
    question: 'Wie viele Pizzen kann die Pizzeria jetzt insgesamt pro Stunde verkaufen?',
    options: [
      'Weiterhin nur 7 Pizzen pro Stunde – Verbesserungen abseits des Engpasses erhöhen den Gesamtausstoß nicht',
      'Sofort 100 Pizzen pro Stunde',
      'Etwa 53 Pizzen pro Stunde (der Durchschnitt)',
      'Gar keine mehr'
    ],
    correct: 0,
    explanation: 'Das ist die zentrale Idee der Theory of Constraints: Solange der Ofen der Engpass bleibt, stauen sich davor nur ungebackene Pizzen!'
  },
  {
    id: 'proc-e5',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'Der Modehersteller Benetton hat früher erst die Wolle gefärbt und dann Pullover gestrickt. Später strickte er weiße Pullover und färbte sie erst ganz am Schluss nach aktuellem Trend.',
    question: 'Warum war dieses Vertauschen der Reihenfolge („Postponement“) so genial?',
    options: [
      'Man bleibt flexibel für die tatsächlich gefragten Trendfarben und bleibt nicht auf unverkäuflichen Farben sitzen',
      'Weil weiße Pullover überhaupt nicht genäht werden müssen',
      'Weil Färben nach dem Nähen völlig kostenlos ist',
      'Weil Kunden keine farbigen Pullover mehr mögen'
    ],
    correct: 0,
    explanation: 'Postponement heißt: Die Festlegung auf konkrete Produktvarianten so weit wie möglich nach hinten verschieben – weniger Restbestände, mehr Flexibilität!'
  },
  {
    id: 'proc-e6',
    topic: 'process',
    easy: true,
    image: './assets/workshop-gears.jpg',
    scenario: 'In einem Restaurant kommen im Schnitt alle 5 Minuten neue Gäste an, die eine Bestellung aufgeben.',
    question: 'Wie nennt man diesen Zeitabstand, in dem die Kunden Nachfrage auslösen?',
    options: [
      'Taktzeit (Kundentakt)',
      'Rüstzeit',
      'Durchlaufzeit',
      'Sicherheitsbestand'
    ],
    correct: 0,
    explanation: 'Die Taktzeit gibt der Kunde vor („alle 5 Minuten ein Wunsch“). Der Betrieb muss eine Zykluszeit ≤ 5 Min schaffen, damit kein Stau entsteht.'
  },

  // --- Kap 5 Einstieg (queue-e1..e6) ---
  {
    id: 'queue-e1',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Eine Supermarktkasse kann locker 30 Kunden pro Stunde abkassieren, und im Schnitt kommen nur 22 Kunden pro Stunde.',
    question: 'Warum bildet sich dort im Alltag trotzdem regelmäßig eine Warteschlange?',
    options: [
      'Wegen des Zufalls: Kunden kommen nicht im exakten Sekundentakt an, und manche Einkäufe dauern länger als andere',
      'Weil die Kasse langsamer ist als die Kundenankünfte',
      'Weil im Supermarkt genau 30 Kassen stehen',
      'Das ist unmöglich – es entsteht niemals eine Schlange'
    ],
    correct: 0,
    explanation: 'Genau deshalb gibt es die Warteschlangentheorie! Selbst bei freier Kapazität sorgen zufällige Schwankungen (Variabilität) für Schlangen.'
  },
  {
    id: 'queue-e2',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Am Postschalter hörst du im OM das griechische Zeichen ρ (Rho = Auslastung), z. B. ρ = 75 %.',
    question: 'Was bedeutet „Auslastung ρ = 75 %“ in ganz normalen Worten?',
    options: [
      'Der Mitarbeiter am Schalter bedient in 75 % der Zeit Kunden und hat 25 % der Zeit keinen Kunden vor sich',
      '75 % der Kunden verlassen die Post verärgert',
      'Jeder Kunde wartet genau 75 Minuten',
      'Es stehen immer exakt 75 Personen im Raum'
    ],
    correct: 0,
    explanation: 'Auslastung ρ = Ankunftsrate / Bedienrate zeigt schlicht, zu welchem Anteil der Server beschäftigt ist. 1 − ρ ist die freie Leerlaufzeit!'
  },
  {
    id: 'queue-e3',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Ein Manager will „maximal effizient“ sein und plant die Hotline so knapp, dass die Auslastung bei 98 % liegt.',
    question: 'Was passiert in Wirklichkeit mit den Wartezeiten der Anrufer bei 98 % Auslastung?',
    options: [
      'Die Wartezeiten explodieren extrem nach oben, weil kaum noch Puffer da ist, um kleine Schwankungen abzubauen',
      'Alle Anrufer kommen sofort ohne Wartezeit dran',
      'Die Wartezeit bleibt genauso kurz wie bei 50 % Auslastung',
      'Die Anrufe werden automatisch doppelt so schnell bearbeitet'
    ],
    correct: 0,
    explanation: 'Das ist die berühmte Warteschlangen-Explosion: Ab ~80–90 % Auslastung schießt die Wartezeit steil nach oben – ein kleiner Puffer wirkt Wunder!'
  },
  {
    id: 'queue-e4',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'In der Warteschlangentheorie steht oft die Abkürzung „FCFS“.',
    question: 'Welche alltägliche Regel verbirgt sich hinter FCFS (First-Come-First-Served)?',
    options: [
      'Wer zuerst ankommt, wird auch zuerst bedient – wie an einer normalen Kasse',
      'Der Kunde mit dem größten Einkauf darf immer vor',
      'Wer zuletzt kommt, wird zuerst bedient',
      'Die Kunden werden per Zufall ausgelost'
    ],
    correct: 0,
    explanation: 'FCFS ist die faire Standard-Reihenfolge „der Reihe nach“ im klassischen M/M/1-Modell.'
  },
  {
    id: 'queue-e5',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Du stehst 6 Minuten in der Bäckereischlange und brauchst dann 2 Minuten an der Theke zum Bezahlen.',
    question: 'Wie unterscheiden sich im OM deine reine Wartezeit (WQ) und deine gesamte Systemzeit (WS)?',
    options: [
      'Wartezeit WQ = 6 Min (nur Schlange) · Systemzeit WS = 8 Min (Warten + Bedienen zusammen)',
      'WQ = 8 Min · WS = 6 Min',
      'Beide betragen nur 2 Minuten',
      'WQ zählt nur die Zeit außerhalb der Bäckerei'
    ],
    correct: 0,
    explanation: 'Merke dir die beiden Buchstaben: Q = Queue (nur Warteschlange), S = System (alles zusammen, also Schlange + Bedienung am Schalter)!'
  },
  {
    id: 'queue-e6',
    topic: 'queue',
    easy: true,
    image: './assets/marble-queue.jpg',
    scenario: 'Am Flughafen warten alle Passagiere in EINER gemeinsamen Schlange und gehen immer zum nächsten freien Check-in-Schalter statt vor jedem Schalter eine eigene Schlange zu bilden.',
    question: 'Warum fühlt sich das nicht nur fairer an, sondern verkürzt auch rechnerisch die Wartezeit?',
    options: [
      'Weil kein Schalter ungenutzt leer steht, während nebenan noch eine lange Schlange wartet',
      'Weil die Schalter dadurch doppelt so schnell tippen',
      'Weil weniger Passagiere fliegen',
      'Weil Gepäck nicht mehr gewogen wird'
    ],
    correct: 0,
    explanation: 'Eine gemeinsame Schlange vor mehreren Servern (M/M/c) bündelt die Kapazität und vermeidet das klassische „Ich stehe mal wieder in der langsamsten Schlange!“-Problem.'
  },

  // --- Kap 6 Einstieg (qual-e1..e6) ---
  {
    id: 'qual-e1',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Jemand behauptet: „Hohe Qualität bedeutet im OM einfach nur, dass ein Produkt möglichst teuer und luxuriös ist.“',
    question: 'Stimmt das laut DIN-Definition von Qualität?',
    options: [
      'Nein – Qualität heißt, dass ein Produkt die festgelegten Kunden- und Spezifikationsanforderungen zuverlässig erfüllt',
      'Ja – nur Luxusmarken können Qualität haben',
      'Ja – Qualität wird direkt am Verkaufspreis gemessen',
      'Nein – Qualität beschreibt ausschließlich die Farbe eines Produkts'
    ],
    correct: 0,
    explanation: 'Auch ein günstiges Alltagsprodukt (z. B. eine 200-ml-Colaflasche) hat Top-Qualität, wenn Füllmenge, Dichtigkeit, Etikett und Geschmack exakt den Anforderungen entsprechen.'
  },
  {
    id: 'qual-e2',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Eine undichte Dichtung wird entweder schon am Zeichenbrett bemerkt (1 €), erst in der Fabrik (10 €) oder erst nach Verkauf beim Kunden (1.000 €).',
    question: 'Welche einfache Grundregel des Qualitätsmanagements steckt hinter dieser „Zehnerregel“?',
    options: [
      'Je später ein Fehler entdeckt wird, desto teurer wird er – Fehler von vornherein zu vermeiden lohnt sich enorm',
      'Man sollte Fehler erst beim Kunden suchen, um Prüfkosten zu sparen',
      'Ein Fehler kostet in jeder Phase exakt gleich viel',
      'Jeder Fehler tritt automatisch zehnmal auf'
    ],
    correct: 0,
    explanation: 'Rückrufe, Imageverlust und Reklamationen sind extrem teuer – vorbeugendes Qualitätsmanagement spart am Ende viel Geld.'
  },
  {
    id: 'qual-e3',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Stell dir eine „Regelkarte“ an der Cola-Abfüllanlage wie ein kleines Diagramm mit einer oberen und einer unteren Warnlinie vor.',
    question: 'Wozu schaut der Anlagenführer regelmäßig auf diese Regelkarte?',
    options: [
      'Um sofort zu merken, wenn die Maschine aus dem normalen Schwankungsbereich ausbricht und verstellt ist',
      'Um die Urlaubspläne der Mitarbeiter einzutragen',
      'Um den Verkaufspreis im Supermarkt festzulegen',
      'Um die Lieferzeit der LKW zu berechnen'
    ],
    correct: 0,
    explanation: 'Minimales Wackeln ist normal (zufällige Variation). Schießt ein Messpunkt über die Eingriffsgrenze, liegt ein echtes Problem vor (systematische Variation)!'
  },
  {
    id: 'qual-e4',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Ein Bogenschütze schießt 10 Pfeile extrem eng zusammen auf einen kleinen Fleck – leider aber weit links neben der Zielscheiben-Mitte.',
    question: 'Welcher wichtige Qualitäts-Unterschied lässt sich an diesem Bild sofort verstehen?',
    options: [
      'Der Prozess ist zwar stabil/gleichmäßig (kleine Streuung), aber nicht prozessfähig, weil er das eigentliche Ziel (Toleranzmitte) verfehlt',
      'Der Schütze ist perfekt prozessfähig, weil die Pfeile eng zusammenliegen',
      'Enge Pfeile bedeuten immer hohe Streuung',
      'Streuung und Zielmitte sind dasselbe'
    ],
    correct: 0,
    explanation: 'Genau das ist der Unterschied zwischen Cp (wie eng liegen die Pfeile?) und Cpk (liegen sie auch wirklich in der Mitte des Ziels?)!'
  },
  {
    id: 'qual-e5',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'Ein moderner USB-C-Stecker passt egal wie herum man ihn einsteckt, und eine SIM-Karte hat eine abgeschrägte Ecke, damit man sie nicht falsch einsetzen kann.',
    question: 'Welches japanische Qualitätsprinzip steckt hinter solchen „narrensicheren“ Ideen?',
    options: [
      'Poka-Yoke (unbeabsichtigte Fehler technisch unmöglich machen)',
      'Benchmarking',
      'Pareto-Analyse',
      'Six-Sigma-Shift'
    ],
    correct: 0,
    explanation: 'Poka-Yoke verhindert Flüchtigkeitsfehler direkt durch kluge Konstruktion oder Sensoren – besser als hinterher defekte Teile auszusortieren!'
  },
  {
    id: 'qual-e6',
    topic: 'quality',
    easy: true,
    image: './assets/glass-bottles.jpg',
    scenario: 'In einer Fabrik treten 12 verschiedene kleine Fehlerarten auf – aber 80 % aller Reklamationen kommen von nur zwei davon.',
    question: 'Welches einfache Diagramm sortiert Fehler nach Häufigkeit, damit man zuerst die größten Brocken anpackt?',
    options: [
      'Das Pareto-Diagramm (80/20-Prinzip)',
      'Das Gantt-Diagramm',
      'Die Warteschlangenkurve',
      'Die Lorenz-Kurve'
    ],
    correct: 0,
    explanation: 'Das Pareto-Diagramm zeigt sofort die „wenigen wichtigen“ Ursachen, bei denen eine Verbesserung den größten Effekt bringt.'
  },

  // --- Kap 7 Einstieg (inv-e1..e6) ---
  {
    id: 'inv-e1',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Lager kosten Miete, binden Geld und brauchen Verwaltung. Trotzdem halten fast alle Unternehmen Lagerbestände.',
    question: 'Was ist einer der wichtigsten Gründe für ein Lager?',
    options: [
      'Als Puffer, damit man Kunden auch bei Nachfragespitzen oder verspäteten Lieferungen sofort bedienen kann',
      'Nur damit leere Hallen voll aussehen',
      'Weil gelagerte Ware automatisch immer wertvoller wird',
      'Um die Durchlaufzeit künstlich zu verlängern'
    ],
    correct: 0,
    explanation: 'Lager erfüllen wichtige Aufgaben wie die Puffer-, Entkopplungs-, Sortiments- und Zeitüberbrückungsfunktion.'
  },
  {
    id: 'inv-e2',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Du bestellst Kaffeebohnen für dein Café: Bestellst du jede Woche nur 1 Paket, zahlst du ständig Versandgebühren. Bestellst du 500 Pakete auf einmal, ist dein Lager überfüllt und teuer.',
    question: 'Welches OM-Modell findet genau die goldene Mitte zwischen „zu oft klein bestellen“ und „zu riesig einlagern“?',
    options: [
      'Das Bestellmengenmodell (EOQ / Andler-Formel)',
      'Die lineare Regression',
      'Die x̄-Regelkarte',
      'Die Delphi-Methode'
    ],
    correct: 0,
    explanation: 'EOQ wägt fixe Bestellkosten (Versand/Aufwand je Bestellung) gegen Lagerhaltungskosten ab und findet genau das Kostenminimum!'
  },
  {
    id: 'inv-e3',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Deine Tankanzeige im Auto leuchtet auf, wenn noch Sprit für 80 km im Tank ist – rechtzeitig, damit du noch bequem zur nächsten Tankstelle kommst.',
    question: 'Welchem Begriff aus dem Bestandsmanagement entspricht genau diese Warnschwelle?',
    options: [
      'Dem Bestellpunkt (Meldebestand s)',
      'Der optimalen Bestellmenge x*',
      'Der Critical Ratio',
      'Dem Lagerumschlag'
    ],
    correct: 0,
    explanation: 'Der Bestellpunkt s sagt dir „WANN“ bestellt wird: Sobald der Bestand auf s fällt, löst du eine Bestellung aus, damit die Ware vor dem Leerstand ankommt.'
  },
  {
    id: 'inv-e4',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Ein Bäcker backt morgens frische Croissants für den Tag. Abends kann er übrig gebliebene Croissants nicht mehr zum vollen Preis verkaufen; sind es zu wenige, gehen Kunden leer aus.',
    question: 'Welches berühmte OM-Modell beschreibt genau solche „Einmal bestellen vor der Saison/dem Tag“-Entscheidungen?',
    options: [
      'Das Newsvendor-Modell (Zeitungsverkäufer-Modell)',
      'Das M/M/1-Warteschlangenmodell',
      'Die Theory of Constraints',
      'Das Holt-Winters-Verfahren'
    ],
    correct: 0,
    explanation: 'Immer wenn man vor einer Periode nur EINMAL bestellt und Reste verfallen oder rabattiert werden (Zeitungen, Croissants, Winterjacken, Saison-Räder), greift der Newsvendor!'
  },
  {
    id: 'inv-e5',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Im Fahrradwerk kosten Akkupacks ein kleines Vermögen, während Unterlegscheiben nur wenige Cent kosten.',
    question: 'Wobei hilft die ABC-Analyse einem Einkäufer ganz praktisch?',
    options: [
      'Sie trennt die wenigen sehr wertvollen A-Artikel (hoher Wertanteil) von den vielen günstigen C-Artikeln, um gezielt Aufmerksamkeit zu verteilen',
      'Sie sortiert alle Artikel rein alphabetisch von A bis Z',
      'Sie misst die Temperatur in der Lagerhalle',
      'Sie legt die Reihenfolge im LKW fest'
    ],
    correct: 0,
    explanation: 'A-Teile binden oft 70–80 % des Einkaufswerts – hier lohnt sich präzise Steuerung, während man C-Teile einfach und mit günstigem Puffer laufen lässt.'
  },
  {
    id: 'inv-e6',
    topic: 'inventory',
    easy: true,
    image: './assets/warehouse-crates.jpg',
    scenario: 'Statt zwei getrennte kleine Lager in Münster und Greven zu betreiben, legt MünsterRad den Bestand in ein einziges gemeinsames Lager zusammen.',
    question: 'Warum braucht man beim gemeinsamen Lager („Risk-Pooling“) insgesamt weniger Sicherheitsbestand?',
    options: [
      'Weil sich unerwartet hohe Nachfrage an einem Ort und etwas ruhigere Nachfrage am anderen Ort gegenseitig ausgleichen',
      'Weil das gemeinsame Lager doppelt so hohe Miete kostet',
      'Weil Kunden dann weniger Fahrräder kaufen',
      'Weil man im Zentrallager keine Lieferzeiten mehr hat'
    ],
    correct: 0,
    explanation: 'Risk-Pooling nutzt den Ausgleichseffekt: Schwankungen glätten sich im gemeinsamen Topf, sodass man mit weniger Reserve dieselbe Lieferfähigkeit erreicht!'
  },

  // --- Kap 8 Einstieg (pps-e1..e6) ---
  {
    id: 'pps-e1',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'In einer Fahrradfabrik gibt es Kundenwünsche auf der einen Seite und begrenzte Mitarbeiter und Maschinen auf der anderen.',
    question: 'Was ist die ganz grundlegende Aufgabe der Produktionsplanung und -steuerung (PPS)?',
    options: [
      'Die Kundenbedarfe mit den verfügbaren Kapazitäten abzugleichen und realistische Mengen und Termine festzulegen',
      'Ausschließlich neue Werbeslogans für Fahrräder zu erfinden',
      'Nur die Kantine im Werk zu organisieren',
      'Alle Maschinen dauerhaft abzuschalten'
    ],
    correct: 0,
    explanation: 'PPS bringt Marktbedarf und Werkskapazität zusammen – damit die richtigen Produkte wirtschaftlich und termingerecht fertig werden.'
  },
  {
    id: 'pps-e2',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Im „Magischen Viereck“ der PPS stehen sich vier Ziele gegenüber – z. B. hohe Lieferbereitschaft und geringe Lager-Kapitalbindung.',
    question: 'Warum nennt man es ein „magisches“ Viereck?',
    options: [
      'Weil man nicht alle vier Ziele gleichzeitig maximieren kann – verbessert man das eine, leidet oft ein anderes',
      'Weil die Zahlen darin per Zufall erscheinen',
      'Weil es nur in der Zauberartikel-Industrie gilt',
      'Weil genau vier Mitarbeiter im Werk arbeiten'
    ],
    correct: 0,
    explanation: 'Mehr Lager hebt die Lieferbereitschaft, bindet aber Kapital. Maximale Auslastung spart Maschinen, erzeugt aber lange Warte- und Durchlaufzeiten!'
  },
  {
    id: 'pps-e3',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Ein Autobauer plant für das nächste halbe Jahr erst einmal grob in „Autos pro Monat“, statt sofort jede einzelne Sitzfarbe und Felge für jeden Dienstag festzulegen.',
    question: 'Wie nennt man dieses sinnvolle Zusammenfassen zu groben Produktgruppen?',
    options: [
      'Aggregation (Aggregierte Planung)',
      'Qualitätskontrolle',
      'Rekursion',
      'Linearisierung'
    ],
    correct: 0,
    explanation: 'Aggregation reduziert die Komplexität enorm: Erst grob Personal, Lager und Mengen je Monat planen – die feinen Einzelprodukte folgen später im MPS!'
  },
  {
    id: 'pps-e4',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Ein Fahrradhersteller hat im Sommer doppelt so viel Nachfrage wie im Winter. Er hält sein Stammteam das ganze Jahr gleich groß und baut im Winter Fahrräder auf Lager vor.',
    question: 'Welche Produktionsstrategie verfolgt er damit?',
    options: [
      'Kapazitätsfixierung (Level Strategy)',
      'Bedarfsverfolgung (Chase Strategy)',
      'Just-in-Time ohne Lager',
      'Poka-Yoke'
    ],
    correct: 0,
    explanation: 'Level = konstante Kapazität (ruhiges Team, dafür Lagerkosten). Das Gegenteil ist Chase = Personal jeden Monat an den Bedarf anpassen (kaum Lager, hohe Einstell-/Entlassungskosten).'
  },
  {
    id: 'pps-e5',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Aus dem groben Monatsplan „680 Räder im Mai“ wird nun genau aufgeteilt: „478 Lasto und 202 Cargo Pro“.',
    question: 'Wie heißt dieser Schritt vom groben Gruppenplan zum konkreten Endprodukt-Programm?',
    options: [
      'Produktionsprogrammplanung / MPS (Disaggregation)',
      'ABC/XYZ-Analyse',
      'Newsvendor-Modell',
      'FMEA'
    ],
    correct: 0,
    explanation: 'Disaggregation heißt „wieder feiner aufteilen“: Das Master Production Schedule (MPS) legt verbindlich fest, welches Endprodukt wann gebaut wird.'
  },
  {
    id: 'pps-e6',
    topic: 'prodplan',
    easy: true,
    image: './assets/blueprint-blocks.jpg',
    scenario: 'Das geplante Mai-Programm steht – jetzt schaut die Planerin kurz nach, ob die Schweißanlage diese Menge überhaupt stundenmäßig schafft.',
    question: 'Wie nennt man diesen Machbarkeits-Check der Hauptressourcen?',
    options: [
      'Grobkapazitätsplanung (RCCP)',
      'Lineare Regression',
      'Delphi-Methode',
      'Six Sigma'
    ],
    correct: 0,
    explanation: 'RCCP (Rough-Cut Capacity Planning) ist der Realitäts-Check: Reichen die Hauptkapazitäten nicht, geht eine Rückmeldung zurück ans MPS!'
  }
];
