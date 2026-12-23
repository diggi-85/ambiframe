// Datenmodell von Ambiframe – entspricht custom_components/ambiframe/validation.py

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, { entity_id: string; area_id?: string | null; device_id?: string | null; platform?: string; translation_key?: string | null }>;
  devices?: Record<string, { area_id?: string | null }>;
  areas?: Record<string, { area_id: string; name: string }>;
  user?: { is_admin: boolean; name: string };
  language?: string;
  connection: {
    subscribeMessage<T>(callback: (msg: T) => void, msg: Record<string, unknown>): Promise<() => Promise<void> | void>;
  };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  /** Zustand übersetzt, wie im HA-Dashboard („printing“ → „Druckt“) – nur im echten HA vorhanden */
  formatEntityState?: (stateObj: HassEntity, state?: string) => string;
  /** Seitenleiste von HA – darunter alle Dashboards (component_name „lovelace“) */
  panels?: Record<string, { url_path: string; title?: string | null; component_name: string }>;
}

export type Condition =
  | { condition: "state" | "not_state"; entity: string; state: string | string[]; attribute?: string }
  | { condition: "numeric"; entity: string; above?: number; below?: number; attribute?: string }
  | { condition: "within_days"; entity: string; days: number; attribute?: string }
  | { condition: "any_state"; entity?: string; entities: string[]; state: string | string[] }
  /** Uhrzeit „HH:MM“; über Mitternacht möglich (after 22:00, before 05:00) */
  | { condition: "time"; after?: string; before?: string }
  /** Gruppen: alle (and), mindestens eine (or), keine (not) */
  | { condition: "and" | "or" | "not"; conditions: Condition[] }
  /** Jinja-Vorlage, wahr wie in HA („true“, „on“, Zahl ≠ 0) */
  | { condition: "template"; value_template: string }
  /** Entität hat sich in den letzten `minutes` Minuten geändert (optional zu `state`) */
  | { condition: "changed"; entity: string; minutes?: number; state?: string | string[] }
  /** Nur auf diesen Displays bzw. nur in dieser Ausrichtung */
  | { condition: "display"; displays: string[] }
  | { condition: "orientation"; orientation: "landscape" | "portrait" };

/** Wo eine Bedingung ausgewertet wird – fehlt etwas, gelten Display- und Ausrichtungs-Bedingungen als erfüllt */
export interface ConditionContext {
  display?: string;
  orientation?: "landscape" | "portrait";
}

export interface TapAction {
  /** toggle: ein/aus · more_info: HA-Dialog · perform: Dienst · page: Seite zeigen · popup: Lovelace-Karte · pause · dashboard */
  action: "toggle" | "more_info" | "perform" | "page" | "popup" | "pause" | "dashboard";
  entity?: string;
  /** perform: „domain.dienst“, z. B. script.turn_on */
  perform?: string;
  data?: Record<string, unknown>;
  page?: string;
  /** popup: Karte wie im Dashboard, Titel, schließt nach timeout s (Standard 30) */
  card?: Record<string, unknown>;
  title?: string;
  timeout?: number;
  /** Vorher nachfragen; Text statt „Wirklich?“ möglich */
  confirm?: boolean | string;
}

export interface ColorSet {
  bg?: string;
  ink?: string;
  accent?: string;
  card?: string;
  /** Deckkraft der Kartenfarbe in % */
  card_opacity?: number;
  good?: string;
  alert?: string;
  cold?: string;
}

/** Darstellung eines einzelnen Widgets */
export interface WidgetLook {
  /** als Karte (Fläche, Rand, Radius des Stils) */
  card?: boolean;
  accent?: string;
  ink?: string;
  /** Größe in % (100 = normal) */
  size?: number;
  /** Deckkraft in % */
  opacity?: number;
  /** Innenabstand in px */
  padding?: number;
  /** Bewegung nur dieser Kachel: off = still, sonst eigene Art wie chart_motion; motion_duration = eigene Dauer in s (fehlt = wie die Seite) */
  motion?: "soft" | "spring" | "fade" | "off";
  motion_duration?: number;
  /** Kachel: eigene Kartenfarbe und deren Deckkraft in % */
  bg?: string;
  bg_opacity?: number;
  /** Eckenradius dieser Kachel in px */
  radius?: number;
  border?: "none" | "line" | "accent";
  /** Glas: Hintergrund hinter der Kachel verschwimmt */
  glass?: boolean;
  shadow?: "none" | "soft" | "strong";
  /** false: Überschrift (Beschriftung oben) ausblenden */
  label?: boolean;
}

export type CardStyle = "solid" | "glass" | "outline" | "none";

export interface WidgetConfig {
  id: string;
  type: string;
  x: number;
  y: number;
  w: number;
  h: number;
  options: Record<string, any>;
  show_if?: Condition[];
  /** Aktion beim Antippen bzw. langen Drücken (0,6 s) */
  tap_action?: TapAction;
  look?: WidgetLook;
  hold_action?: TapAction;
  /** Eigene Position im Hochformat (8×12); fehlt sie, ordnet Ambiframe automatisch an */
  portrait?: { x: number; y: number; w: number; h: number };
}

export interface PageConfig {
  id: string;
  name: string;
  duration: number;
  /** ambient: Hintergrund-Animation dieser Seite; fehlt = wie Design */
  background: {
    /** music: unscharfes Cover des laufenden Titels (wie das Musik-Vollbild) */
    type: "none" | "photo" | "color" | "camera" | "music";
    color?: string;
    ambient?: AmbientKind;
    /** camera: HA-Kamera oder Webcam-Link; Standbild alle refresh s (0 = live, Standard 20) */
    entity?: string;
    url?: string;
    refresh?: number;
    /** Ortsname unten rechts (wie die Bildquelle beim Bilderrahmen) */
    name?: string;
    /** Mehrere Webcams: bei jedem Erscheinen der Seite die nächste */
    sources?: { url: string; name?: string; refresh?: number }[];
    /** Abdunkeln für lesbaren Text: fehlt = normal, „light“, „strong“ oder „none“ (Originalbild) */
    shade?: "none" | "light" | "strong";
    /** Foto: Kacheln als Block in die ruhigste Ecke des Fotos rücken (fehlt = bleiben, wo sie stehen) */
    smart_place?: boolean;
    /** Foto: nicht einfärben – keine Tönung, kein Abendfilter, kein warmer Abendschleier */
    original?: boolean;
    /** Foto lebendiger: wanderndes Licht, schwebende Lichter oder sanftes Atmen (fehlt = nichts) */
    fx?: "light" | "bokeh" | "breathe";
    /** Bewegtes Wetterbild riesig hinter den Kacheln (Wetter der Wetter-Kachel dieser Seite); fehlt = aus */
    weather_art?: "large" | "full";
  };
  palette: "normal" | "night";
  /** Fernansicht (eine Hauptaussage, Antippen zeigt die Kacheln): near = nie, far = immer; fehlt = wenn eine Kachel für die Seite spricht */
  distance?: "near" | "far";
  /** Laufbänder auf dieser Seite ausblenden: no_news, no_home oder none (beide); fehlt = wie eingestellt */
  tickers?: "no_news" | "no_home" | "none";
  /** Übergang beim Erscheinen dieser Seite; fehlt = wie Display/Design */
  transition?: Partial<TransitionConfig>;
  /** Bewegung von Zahlen und Diagrammen auf dieser Seite; fehlt = wie Design */
  motion?: MotionConfig;
  show_if?: Condition[];
  /** Relevanz: solange das erfüllt ist, kommt die Seite nach jeder anderen wieder */
  boost_if?: Condition[];
  /** Eigenes CSS nur für diese Seite */
  css?: string;
  /** Privat: im Gäste-Modus nicht zeigen (Kameras, Wer ist wo …) */
  private?: boolean;
  /** Im Kinder-Modus zeigen (gibt es solche Seiten, laufen im Kinder-Modus nur sie) */
  kids?: boolean;
  widgets: WidgetConfig[];
}

export type AmbientKind =
  | "none"
  | "particles"
  | "snow"
  | "stars"
  | "glitter"
  | "flow"
  | "hue"
  | "aurora"
  | "bokeh"
  | "mist"
  | "raindrops"
  | "wind"
  | "clouds"
  | "fireflies"
  | "leaves"
  | "blossoms"
  | "bubbles"
  | "lava"
  | "waves"
  | "fire"
  | "matrix"
  | "warp"
  | "mystify"
  | "logo"
  | "pipes"
  | "confetti"
  | "fireworks"
  | "hearts"
  | "weather";
/** Bewegung von Zahlen, Balken, Kurven und Karten – jede Angabe fehlt = Standard */
export interface DataColor {
  entity: string;
  scale?: "price" | "temperature" | "good_bad";
  /** Wert für das eine Ende (grün/blau) und das andere (rot) */
  low: number;
  high: number;
}

export interface MotionConfig {
  /** nur pro Seite: Art der Bewegung (im Design: chart_motion) */
  style?: "soft" | "spring" | "fade" | "off";
  /** Sekunden je Bewegung (Standard 1.1) */
  duration?: number;
  /** subtle: kurzer Weg ab ~65 %, normal, strong: voller Weg, Karten steigen weiter auf */
  strength?: "subtle" | "normal" | "strong" | "stage";
  /** Karten erscheinen nacheinander (Standard soft) */
  stagger?: "off" | "soft" | "strong";
  /** Neuer Wert, während die Seite steht: glow (aufleuchten, Standard), arrow (▲▼), both, off */
  highlight?: "off" | "glow" | "arrow" | "both";
  /** Welche Zahlen hochzählen: big (große), all (Standard), none */
  count?: "big" | "all" | "none";
  /** page: nur beim Erscheinen der Seite, always (Standard): auch bei neuen Werten gleiten */
  when?: "page" | "always";
  /** Neuer Wert, während die Seite steht: roll (Ziffern rollen wie ein Zählwerk, Standard), count (hochzählen wie beim Erscheinen) */
  change?: "roll" | "count";
  /** Kachel reagiert, wenn ihr Gerät schaltet: pulse (auf: pulsieren, aus: einmal hüpfen), off (Standard) */
  react?: "off" | "pulse";
  /** Solange die Seite steht: live (Standard, leise und passend zum Stil), breathe (Kacheln atmen nach 90 s), off */
  idle?: "live" | "breathe" | "off";
}
export type TransitionKind = "fade" | "blur" | "slide" | "zoom" | "cube" | "flip" | "page" | "curtain" | "circle" | "rise" | "random";
export interface TransitionConfig {
  type: TransitionKind;
  /** Sekunden für den ganzen Wechsel */
  duration: number;
}
/** auto = hell bei Tag, dunkel nach Sonnenuntergang */
export type ThemeMode = "auto" | "light" | "dark";

export type EventKind = "alarm" | "live" | "info" | "page" | "media" | "effect" | "control";

/** Wie ein Moment erscheint: sanft, weich mit Unschärfe, von unten, aus der Mitte, sofort */
export type MomentEnter = "fade" | "soft" | "rise" | "zoom" | "none" | "quick";

export interface EventConfig {
  id: string;
  /** Art „effect“: welche Animation (confetti, fireworks, hearts, snow …) */
  effect?: AmbientKind;
  /** Erscheinen und Dauer von Ein-/Ausblenden in s (fehlt = design.moments, sonst wie bisher) */
  enter?: MomentEnter;
  enter_duration?: number;
  exit_duration?: number;
  name?: string;
  enabled: boolean;
  /** Auslöser; bei „page“ ergänzt um weitere Auslöser, bei „media“ stehen die Player in `entities`. */
  entity?: string;
  entities?: string[];
  from?: string;
  to?: string;
  kind: EventKind;
  camera?: string;
  /** Kamera fürs große Bild (Alarm, Vollbild) – z. B. der HD-Stream; das kleine Bild nimmt `camera` (Standardauflösung) */
  camera_hd?: string;
  /** An der Tür antworten: Optionen dieser Auswahl-Entität (select/input_select, z. B. Reolink-Schnellantwort) als Knöpfe */
  reply_select?: string;
  /** Im Kinder-Modus auslösen? Standard: ja, außer Kamera-Momente (live) */
  kids?: boolean;
  /** Eigene Knöpfe im Klingel-Bild (Tür öffnen, Licht, Skript …) */
  answers?: (TapAction & { name?: string; icon?: string })[];
  title: string;
  /** „page“: diese Seite zeigen; „control“ mit action page: zu dieser Seite springen */
  page?: string;
  /** „control“ (Taste): weiterblättern, zurück, anhalten/weiter oder zu `page` springen */
  action?: "next" | "prev" | "pause" | "page";
  /** „media“: Darstellung des Covers und Wiederholung während der Wiedergabe (Minuten, 0 = aus) */
  /** mini: kleine Karte, bleibt sichtbar, solange etwas läuft (statt kurz beim Liedwechsel) */
  style?: "card" | "fullscreen" | "mini";
  interval?: number;
  where: string;
  text?: string;
  text_attribute?: string;
  icon?: string;
  cost?: string;
  chip?: string;
  duration?: number;
  max?: number;
  hold_after?: number;
  cooldown?: number;
  at_night?: boolean;
  displays?: string[];
  /** Mehrere Displays: all = überall (Standard), present = nur wo gerade jemand ist (sonst überall), wave = nacheinander durchs Haus */
  target?: "all" | "present" | "wave";
  /** Abstand zwischen zwei Displays bei „wave“ in s (Standard 6) */
  wave_delay?: number;
  /** Nur zur Laufzeit (Benachrichtigung): fester Text und Bild statt Entität */
  message?: string;
  image?: string;
  /** Ton: mitgelieferter (gong, alarm …), eigener aus der Tonbibliothek (ID) oder Link/„media-source://…“; Lautstärke 0–100 */
  sound?: string;
  volume?: number;
  /** Wiederholen: einmal (Standard), n-mal oder „loop“ = bis angetippt/geschlossen (höchstens 2 min); Abstand in s */
  sound_repeat?: "once" | "loop" | number;
  sound_interval?: number;
  /** Erinnerung oben rechts (Hinweise): fehlt = bleibt bis angetippt, „off“ = keine, Zahl = nach so vielen Minuten weg */
  reminder?: "off" | number;
  /** Hinweis: Knöpfe „Später erinnern“ (fehlt = an) */
  later?: boolean;
  /** Erinnerung verschwindet, sobald der Auslöser wieder in den Ausgangszustand wechselt (Standard: ja) */
  reminder_clear?: boolean;
  /** Mini-Karte (Medien): nach so vielen Sekunden je Titel ausblenden (fehlt = dauerhaft); nach Pause noch so lange zeigen */
  mini_duration?: number;
  mini_paused?: number;
  /** Optik der Mini-Karte: Ecke, Größe, Cover, Fortschrittsbalken, Hintergrund */
  mini_position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  mini_size?: "small" | "large";
  mini_cover?: boolean;
  mini_progress?: boolean;
  mini_background?: "none";
  /** Form des Musik-Banners (Karte und Mini-Karte): card (Standard), bar = Leiste über die ganze Breite, cover = großes Cover, Text darunter */
  mini_layout?: "card" | "bar" | "cover" | "pill";
  /** Mini-Ansicht und zusätzlich beim Liedwechsel kurz das Cover im Vollbild */
  mini_full?: boolean;
  /** Kamera-Bild-im-Bild: Ecke, Größe, Form (card mit Text darunter, video = nur Bild mit Titel darauf), Ausblenden-Knöpfe */
  pip_position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  pip_size?: "small" | "large";
  pip_layout?: "card" | "video";
  /** Hinweis (info): card = Karte (Standard), headline = Titel riesig über die ganze Seite, Seite dahinter abgedunkelt */
  info_layout?: "card" | "headline";
  pip_snooze?: boolean;
  /** Antippen des Bild-im-Bilds: full = Kamera im Vollbild (Standard), close = schließen */
  pip_tap?: "full" | "close";
  /** Kamera gleich im Vollbild statt als Bild-im-Bild */
  open_full?: boolean;
  /** Meldet eine zweite Kamera gleichzeitig: beide bildschirmfüllend */
  both_full?: boolean;
  /** Vollbild-Kamera endet nach so vielen Sekunden; fehlt/0 = erst, wenn man sie schließt */
  full_duration?: number;
  /** Ruhezeit „HH:MM“–„HH:MM“: stumm (mute) oder gar nicht zeigen (skip) */
  quiet?: { after?: string; before?: string };
  quiet_action?: "mute" | "skip";
  /** Nur, wenn mindestens eine Person zu Hause ist */
  only_home?: boolean;
  /** false = nicht in die Mitteilungszentrale schreiben (z. B. häufige Bewegung) */
  history?: boolean;
  /** Weitere Bedingungen zum Zeitpunkt des Auslösens */
  show_if?: Condition[];
  /** to: "*" = jede Änderung; bei event.*-Entitäten optional nur diese Ereignistypen */
  event_types?: string[];
}

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
/** Ein Eintrag der Wiedergabeliste – alle Regeln optional */
export interface PlaylistItem {
  page: string;
  duration?: number;
  show_if?: Condition[];
  /** nur jede N-te Runde */
  every?: number;
  /** nur zu diesen Uhrzeiten („07:30“, „*:00“ = jede volle Stunde) – dann schiebt sie sich dazwischen */
  at?: string[];
  /** frühestens wieder nach so vielen Minuten */
  gap?: number;
  /** höchstens so oft am Tag */
  per_day?: number;
  /** nur an diesen Wochentagen */
  weekdays?: Weekday[];
  /** nur, wenn sich diese Entität seit dem letzten Zeigen geändert hat (neue Folge, neue Meldung) */
  new_if?: string;
  /** kommt nicht in der Runde, sondern immer direkt nach dieser Seite */
  follows?: string;
}

export interface DisplayConfig {
  id: string;
  name: string;
  /** show_if: Eintrag nur, wenn erfüllt – z. B. morgens andere Seiten als abends */
  /** every: nur jede N-te Runde; at: nur zu diesen Uhrzeiten („07:30“, „*:00“ = jede volle Stunde) – dann schiebt sie sich dazwischen */
  playlist: PlaylistItem[];
  theme?: Theme;
  mode?: ThemeMode;
  /** auto = nach Seitenverhältnis des Geräts (auch beim Drehen) */
  orientation?: "auto" | "landscape" | "portrait";
  transition?: Partial<TransitionConfig>;
  /** tone: Farbe der Nachtseite – fehlt = Bernstein, red = tiefes Rot wie „Nachtwache“ */
  night: { entity?: string; page?: string; tone?: "amber" | "red" };
  /** mode: embedded = Dashboard über Ambiframe; screensaver = Dashboard in Fully, Ambiframe als Bildschirmschoner nach idle s */
  control: { enabled: boolean; mode?: "embedded" | "screensaver"; dashboard: string; idle: number };
  events: "all" | string[];
  /** Diese Taste drücken, wenn sich das Display `after` Sekunden nicht meldet (z. B. Fully „Start-URL laden“) */
  watchdog?: { button?: string; after?: number; notify?: number };
  /** Selbstheilung: neu laden, wenn die Verbindung zu HA lange weg ist (Minuten, 0 = nie), der Speicher fast voll ist, und nachts zur Uhrzeit „HH:MM“ */
  self_heal?: { enabled?: boolean; offline?: number; memory?: boolean; nightly?: string };
  /** Als Karte (HA-App, iPad): selbst neu laden statt Hinweis mit Knopf; `auto_reload` in der Karte hat Vorrang (Studio: Gerät → iPad) */
  card_reload?: boolean;
  /** Pause endet nach so vielen Minuten (0 = nie, Standard 60) */
  pause_minutes?: number;
  /** Lesbarkeit für dieses Display; fehlt = wie Design */
  text_size?: TextSize;
  /** Fernansicht der Seiten; fehlt = an */
  far_view?: boolean;
  /** Textgröße im Kinder-Modus */
  kids_text_size?: TextSize;
  contrast?: "normal" | "high";
  /** Abweichend vom Haupt-Design (fehlt ein Wert, gilt das Design) */
  design?: DisplayDesign;
  /** Töne: stumm, Lautstärke in % (skaliert die des Ereignisses), Ruhezeit */
  sound?: { mute?: boolean; volume?: number; quiet?: { after?: string; before?: string } };
  /** Eigene Fotoquelle; fehlt ein Wert, gilt die aus dem Design */
  photos?: Partial<AmbiframeConfig["photos"]>;
  /** Mit diesem Profil angelegt (kitchen, hallway, bedroom, tv) */
  profile?: string;
  /** Nachrichten-Laufband zeigen; fehlt = an, außer beim Profil Fernseher (im Videostream immer aus) */
  ticker?: boolean;
  /** Laufband für Zuhause (design.home_ticker) auf diesem Display zeigen; fehlt = an */
  home_ticker?: boolean;
  /** Erinnerungen oben rechts zeigen (fehlt = an) */
  reminders?: boolean;
  /** Ab so vielen Erinnerungen zu einem Stapel mit Zahl zusammenfassen (fehlt = 3, 0 = nie) */
  reminders_stack?: number;
  /** Mitteilungszentrale: Verlauf der Ereignisse (fehlt = an) und wie weit er zurückreicht (Stunden, Standard 24) */
  history?: boolean;
  history_hours?: number;
  /** Glocke mit Zahl neuer Mitteilungen oben links (fehlt = an) */
  history_badge?: boolean;
  /** Ecke der Glocke (fehlt = oben links) */
  history_badge_pos?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  /** Dezente Pfeile unten links/rechts zum Blättern; fehlt = an, wenn das Display bedient wird */
  nav?: boolean;
  /** OLED-Schutz: Anzeige wandert alle paar Minuten um wenige Pixel */
  oled?: boolean;
  /** Bildschirm aus, solange alle diese Personen nicht zu Hause sind (Momente wecken trotzdem) */
  screen_off?: { away?: string[] };
  /**
   * Anwesenheit vor dem Display (Präsenz-/Bewegungsmelder, Personen): nach `idle_after` Minuten ohne jemanden
   * ruhen (dim = abdunkeln auf `dim` %, off = Bildschirm aus, page = `idle_page` zeigen); kommt jemand, wacht es auf
   * und zeigt auf Wunsch `wake_page` für `wake_seconds` s. Momente mit „nur wo jemand ist“ fragen dieselben Melder.
   */
  presence?: { entities?: string[]; idle_after?: number; idle?: "none" | "dim" | "off" | "page"; idle_page?: string; dim?: number; wake_page?: string; wake_seconds?: number };
  /** Helligkeit nach Raumlicht: Lux-Sensor, min/max in %, ab wie viel Lux dunkel/hell; hardware = Fully-Helligkeit statt nur abdunkeln */
  brightness?: { entity?: string; min?: number; max?: number; dark_lux?: number; bright_lux?: number; hardware?: boolean };
  /** Ohne Verbindung zu HA: calm = letzte Werte gedämpft und dezenter Hinweis (Standard), none = nichts; nach `after` s; Werte `keep` min behalten */
  offline?: { look?: "calm" | "none"; after?: number; keep?: number };
  /** Videostream als Kamera-Entität (Puppet-Add-on rendert, nur auf Abruf) */
  stream?: { enabled?: boolean; resolution?: "4k" | "1080p" | "both"; interval?: number; renderer?: string };
}

export type DisplayDesign = Partial<
  Pick<AmbiframeConfig["design"], "accent" | "evening" | "fonts" | "ambient" | "colors" | "radius" | "card_style" | "gap" | "css" | "language" | "cover_colors" | "cover_players" | "photo_colors" | "photo_tint" | "type_breathe" | "glass" | "data_color" | "palette" | "chart_motion" | "motion" | "ticker_look" | "ha_theme">
>;

/** far: aus der Ferne – deutlich größer, Kleingedrucktes (Zweitzeilen, Details) entfällt */
export type TextSize = "normal" | "large" | "xlarge" | "far";

/** Zeile im Laufband für Zuhause: erscheint, solange die Entität den Zustand hat bzw. der Wert darüber/darunter liegt */
export interface HomeTickerItem {
  /** false = Zeile bleibt in der Liste, wird aber nicht gezeigt */
  enabled?: boolean;
  /** Nur auf diesen Displays (leer = auf allen) */
  displays?: string[];
  /** batteries: eine Zeile je Akku unter `below` % (Standard 15) – statt jede Entität einzeln einzutragen */
  kind?: "batteries" | "warnings" | "group" | "music" | "conflicts" | "history";
  /** Bei kind: history – Mitteilungen der letzten so vielen Minuten (Standard 60) */
  minutes?: number;
  /** Bei kind: conflicts – welche Prüfungen (fehlt = alle): Heizung im selben Bereich, Regen, niemand zu Hause */
  checks?: ("heating" | "rain" | "away")[];
  /** Zeile nur, wenn außerdem diese Bedingungen gelten */
  show_if?: Condition[];
  /** Bei kind: music – kleines Cover vor der Zeile (Standard an) */
  cover?: boolean;
  /** Bei kind: group – diese Entitäten werden zu einer Zeile zusammengefasst („3 Fenster offen“) */
  entities?: string[];
  /** Gruppe: Namen der Treffer als Bereich („Flur, Keller“, doppelte zusammengefasst) statt als Name der Entität */
  names?: "area";
  /** Gruppe: erst ab so vielen Treffern zeigen (Standard 1) */
  min?: number;
  /** Zeile bleibt so viele Minuten stehen, auch wenn der Zustand schon wieder vorbei ist (Bewegung erkannt: 2) */
  hold?: number;
  /** false = Antippen öffnet keine Einzelheiten */
  detail?: boolean;
  /** Bei kind: warnings – diese Warn-Entitäten (NINA, DWD); leer = automatisch alle gefundenen */
  warn_entities?: string[];
  /** Bei kind: batteries/conflicts nicht melden (Auto, Saugroboter, Gartentür …) */
  exclude?: string[];
  entity?: string;
  /** Zustand, bei dem die Zeile erscheint (fehlt = on) – entfällt, wenn above/below gesetzt ist */
  state?: string;
  above?: number;
  below?: number;
  /** erst nach so vielen Minuten in diesem Zustand */
  after?: number;
  /** eigener Text statt des Namens der Entität */
  text?: string;
  icon?: string;
}

export type Theme = "signature" | "ruhig" | "klar" | "glass" | "daheim" | "editorial" | "aurora" | "pixel" | "arcade" | "cockpit" | "wohnapp" | "axel" | "klartext" | "fallblatt" | "bauhaus" | "softui" | "boho" | "landhaus" | "galerie" | "papier" | "analog" | "eink" | "artdeco" | "terminal" | "verspielt" | "leitsystem" | "swiss" | "rams" | "lobby" | "bilderbuch" | "saisonal" | "hemma" | "hemma_schlicht" | "ha_theme" | "roehre" | "japandi" | "liquid" | "nachtwache"
  // „Jahreszeiten“ zur Laufzeit – nicht in der Konfiguration
  | "saison-weihnachten" | "saison-silvester" | "saison-valentin" | "saison-ostern" | "saison-halloween" | "saison-fruehling" | "saison-sommer" | "saison-herbst" | "saison-winter";

export type PlaceholderSource = "samples" | "bing" | "wikimedia" | "art" | "nasa" | "picsum" | "none";

export interface SoundConfig {
  id: string;
  name: string;
  url: string;
}

export interface AmbiframeConfig {
  version: number;
  /** false = frisch installiert, der Editor startet den Einrichtungsassistenten */
  setup_complete?: boolean;
  design: {
    theme: Theme;
    mode?: ThemeMode;
    accent?: string;
    /** sun: nach Sonnenuntergang wärmer (auf einen Schlag), flow: Wärme folgt fließend dem Sonnenstand, off */
    evening: "sun" | "off" | "flow";
    /** Farben aus dem gerade gezeigten Foto übernehmen (Cover geht vor) */
    photo_colors?: boolean;
    /** Schrift atmet mit dem Tag: variable Titelschriften morgens etwas kräftiger, abends etwas feiner */
    type_breathe?: boolean;
    /** Milchglas-Karten: classic (fehlt) oder liquid – Lichtkante folgt der Sonne, etwas mehr Sättigung */
    glass?: "classic" | "liquid";
    /** Fotos tönen: accent = leicht in Akzentfarbe, duotone = zweifarbig aus Hintergrund und Akzent; fehlt/off = Originalfarben */
    photo_tint?: "off" | "accent" | "duotone";
    /** Daten als Farbe: ein Wert färbt Akzent und Hintergrund leicht ein (price: grün→rot, temperature: blau→rot) */
    data_color?: DataColor;
    /** Schrift-IDs aus fonts.json; fehlt = Schrift des Stils */
    fonts?: { display?: string; text?: string };
    /** Hintergrund-Animation; type fehlt = Standard des Stils */
    ambient?: { type?: AmbientKind; strength?: 1 | 2 | 3; speed?: "slow" | "normal"; color?: string; weather?: string };
    /** Momente: Erscheinen und Dauer von Ein-/Ausblenden in s für alle Ereignisse (fehlt = wie bisher) */
    /** stack: mehrere Hinweise gleichzeitig als eine Karte mit „+N“ (fehlt = an; false = nur der neueste) */
    /** evening/morning: Uhrzeiten für „Später erinnern“ (Standard 18:00 / 07:00) */
    moments?: { enter?: MomentEnter; duration?: number; exit?: number; stack?: boolean; evening?: string; morning?: string };
    transition?: Partial<TransitionConfig>;
    /** Eigene Farben je Hell/Dunkel – überschreiben die des Stils */
    colors?: { dark?: ColorSet; light?: ColorSet };
    /** Eckenradius der Karten in px */
    radius?: number;
    /** Karten aller Widgets: fehlt = wie der Stil */
    card_style?: CardStyle;
    /** Abstand zwischen den Kacheln in px (fehlt = 16) */
    gap?: number;
    /** Sprache von Anzeige und Editor: auto (wie der HA-Benutzer), de oder en */
    language?: "auto" | "de" | "en" | "nl" | "fr";
    /** Lesbarkeit: Größe der kleineren Texte und Kontrast der gedämpften Schrift */
    text_size?: TextSize;
    contrast?: "normal" | "high";
    /** Eigenes CSS für alle Displays */
    css?: string;
    /** Fertige Farbpalette (nordisch, vampir, mocha, retro, nachtstadt, tagesverlauf) */
    palette?: string;
    /** Stil „Wie mein HA-Theme“: Name des HA-Themes; fehlt = das in HA aktive */
    ha_theme?: string;
    /** Farben passend zum Cover der laufenden Musik (Hintergrund, Akzent, Karten) */
    cover_colors?: boolean;
    /** Nur diese Player; leer = alle */
    cover_players?: string[];
    /** Veraltet (bis 0.18): false = keine Bewegung – heute chart_motion: "off" */
    count_up?: boolean;
    /** Bewegung von Zahlen, Balken, Kurven und Ringen: soft (ruhig), spring (federnd), fade (einblenden), off; fehlt = wie der Stil */
    chart_motion?: "soft" | "spring" | "fade" | "off";
    /** Feinheiten der Bewegung (Tempo, Deutlichkeit, nacheinander, Hervorhebung) */
    motion?: Omit<MotionConfig, "style">;
    /** Nachrichten-Laufband am unteren Rand über allen Seiten (Optionen wie beim Nachrichten-Widget) */
    news_band?: { enabled?: boolean; feeds?: unknown[]; max?: number; speed?: number; /** Zeilen des Laufbands für Zuhause laufen im selben Band vorweg */ mix?: boolean; /** Quellen im Wechsel statt nur nach Zeit */ interleave?: boolean };
    /** Antippen einer Laufband-Zeile öffnet die Einzelheiten (fehlt = an) */
    ticker_detail?: boolean;
    /** Form der Laufbänder: passend zum Stil (fehlt), Leiste, schwebend oder nur Linie */
    ticker_look?: "bar" | "float" | "line";
    /** Laufband am unteren Rand über allen Seiten – nur sichtbar, wenn eine Zeile zutrifft */
    home_ticker?: HomeTickerItem[];
    /** Tempo des Laufbands für Zuhause in px/s (wie beim Nachrichten-Laufband, Standard 45) */
    home_ticker_speed?: number;
    /** Gespeicherte eigene Stile (Momentaufnahme des Designs) */
    presets?: { name: string; design: Record<string, unknown> }[];
  };
  photos: {
    folder: string;
    /** Veraltet: Bing an/aus – gilt nur, solange `placeholder` fehlt */
    bing: boolean;
    bing_mix?: boolean;
    bing_market?: string;
    credit: boolean;
    icloud?: string;
    /** Geteiltes Google-Fotos-Album (https://photos.app.goo.gl/…) */
    google?: string;
    /** Platzhalter-Bilder, solange keine eigenen Fotos da sind; fehlt = Bing (ältere Konfigurationen) */
    placeholder?: PlaceholderSource;
    /** Platzhalter auch zwischen die eigenen Fotos mischen */
    placeholder_mix?: boolean;
    /** Hochkant-Fotos auf Querformat: pair = zwei nebeneinander (Standard), fit = ganz zeigen, fill = füllend zuschneiden */
    portrait?: "pair" | "fit" | "fill";
    /** Langsames Zoomen/Schwenken der Fotos: off, soft, strong; fehlt = normal (Richtung wechselt je Foto) */
    motion?: "off" | "soft" | "strong";
  };
  /** Eigene Töne für Ereignisse: Name und Quelle (Link, /local/… oder media-source://…) */
  sounds?: SoundConfig[];
  /** KI-Zusammenfassung (ai_task, bevorzugt Gemini) */
  /** Benachrichtigungen an notify.ambiframe_*: wie lange, Ton, Erinnerung, Optik, nachts, welche Displays */
  notify?: { duration?: number; sound?: string; reminder?: "off" | number; layout?: "card" | "headline"; later?: boolean; at_night?: boolean; target?: "all" | "present" | "wave"; icon?: string };
  summary?: { enabled?: boolean; times?: string[]; ai_task?: string; style?: "facts" | "friendly"; /** Abend: erst Rückblick auf den Tag (Standard an) */ review?: boolean; /** Tageswerte für den Abendrückblick */ review_entities?: string[] };
  displays: DisplayConfig[];
  pages: PageConfig[];
  events: EventConfig[];
  /** Eigene Vorlagen: Widget-Gruppen und ganze Seiten */
  templates?: {
    widgets?: { name: string; widgets: WidgetConfig[] }[];
    pages?: { name: string; page: Omit<PageConfig, "id" | "name"> }[];
  };
}

export interface Photo {
  url: string;
  credit: string;
  /** zweites Hochkant-Foto daneben (Querformat-Display) */
  pair?: string;
  /** Hochkant-Foto ganz zeigen, unscharf hinterlegt */
  fit?: boolean;
}
