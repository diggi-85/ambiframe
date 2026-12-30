// @vitest-environment happy-dom
// Momente: welche Zeichnung passt, welcher Auftritt gilt, ist die Warnfarbe überall lesbar
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "lit";
import { describe, expect, it } from "vitest";
import { lookOf, stageSecs, urgentColor } from "../src/display/moment-stage";
import { MomentViews } from "../src/display/moment-views";
import { MOTIFS, isMotif, motifOf, wasteArt } from "../src/moment-art";
import { MOTIF_GROUPS } from "../src/editor/motif-groups";
import { BIN_COLORS } from "../src/icons";
import { pictogramOf } from "../src/widgets/pictograms";
import { contrastOn } from "../src/styles";
import { EN } from "../src/i18n-en";
import { FR } from "../src/i18n-fr";
import { NL } from "../src/i18n-nl";
import type { EventConfig, Hass } from "../src/types";

const hass = { states: {} } as unknown as Hass;
const ev = (title: string, extra: Partial<EventConfig> = {}) => ({ id: "x", kind: "info", title, where: "", enabled: true, ...extra }) as EventConfig;

describe("Zeichnung zum Anlass", () => {
  it.each([
    ["Waschmaschine fertig", "washer"], ["Trockner fertig", "dryer"], ["Spülmaschine fertig", "dishwasher"], ["Die Garage ist noch offen", "garage"],
    ["Paket ist da", "parcel"], ["Es klingelt", "bell"], ["Sturmwarnung", "storm"], ["Gewitter zieht auf", "thunder"], ["Alles Gute zum Geburtstag", "cake"],
    ["Washing machine finished", "washer"], ["Lave-linge terminé", "washer"],
    ["Mülltonnen rausstellen", "bin"], ["Gelber Sack rausstellen", "binsack"], ["Müllauto kommt", "bintruck"], ["Altglas wegbringen", "glass"], ["Altpapier rausstellen", "paper"],
    ["Sperrmüll rausstellen", "bulky"], ["Grünschnitt rausstellen", "garden"], ["Tabletten nehmen", "pill"], ["Katze füttern", "pet"], ["Essen ist fertig", "food"],
    ["Bus kommt in 5 Minuten", "bus"], ["Schulranzen packen", "school"], ["Take out the trash", "bin"], ["Kliko buiten zetten", "bin"], ["Sortir la poubelle", "bin"],
    ["Alles Gute, Kim!", "cake"], ["Alles Gute zum Hochzeitstag", "heart"],
  ])("%s → %s", (title, motif) => expect(motifOf(ev(title), hass)).toBe(motif));
  it("gute Wünsche: Torte, zum neuen Jahr Feuerwerk, und das eigene Symbol geht vor", () => {
    expect(motifOf(ev("Alles Gute im neuen Jahr!", { kind: "effect", effect: "fireworks" }), hass)).toBe("fireworks");
    expect(motifOf(ev("Alles Gute!", { icon: "heart" }), hass)).toBe("heart");
  });
  it("fällt nicht auf Wortteile herein", () => {
    expect(motifOf(ev("Temperatur im Keller"), hass)).not.toBe("gate");
    expect(motifOf(ev("Fire TV ist an"), hass)).not.toBe("smoke");
    expect(motifOf(ev("Carbon"), hass)).not.toBe("car");
    expect(motifOf(ev("Termin bei Schulz"), hass)).toBe("calendar");
    expect(motifOf(ev("Zug nach Essen"), hass)).toBe("train");
    for (const plain of ["Martin kommt", "Peter Vogel ruft an", "Adventure", "Partykeller aufräumen", "Streifen", "Guten Appetit", "First aid course", "Kinderzimmer", "Wintergarten", "Zwischenstand"]) expect(motifOf(ev(plain), hass), plain).toBeUndefined();
    expect(motifOf(ev("Kerstin ist da"), hass)).not.toBe("tree");
    expect(motifOf(ev("Partykeller Licht an"), hass)).toBe("light");
    expect(motifOf(ev("Akku vom E-Bike leer"), hass)).toBe("battery");
    expect(motifOf(ev("Vögel füttern"), hass)).toBe("birds");
    expect(motifOf(ev("Der Saugroboter braucht Hilfe"), hass)).toBe("robot");
    expect(motifOf(ev("Die Waschmaschine braucht Hilfe"), hass)).toBe("washer");
    expect(motifOf(ev("Oma braucht Hilfe"), hass)).toBe("sos");
  });
  it.each(Object.entries({
    binbio: "Biotonne rausstellen", binpaper: "Papiertonne", binpack: "Gelbe Tonne", binrest: "Restmüll morgen", wastetree: "Weihnachtsbaum wird abgeholt", hazard: "Schadstoffmobil kommt", ewaste: "Elektroschrott wegbringen", clothes: "Altkleider rausstellen",
    shopping: "Einkaufen", cleaning: "Bad putzen", ironing: "Bügeln", filter: "Filter wechseln", tank: "Entfeuchter voll", grill: "Grillen", kettle: "Tee ist fertig", bed: "Bett frisch beziehen", tooth: "Zahnarzt", mowing: "Rasen mähen", shovel: "Schnee schippen",
    hen: "Hühnerklappe zu", dog: "Hund Gassi gehen", dandelion: "Pollenflug", suitcase: "Koffer packen", plane: "Flug nach Rom", traffic: "Stau auf dem Weg", tyre: "Reifen wechseln", doctor: "Arzttermin", scissors: "Friseur", tools: "Handwerker kommt", ticket: "Kino",
    sos: "Sturz erkannt", motion: "Bewegung im Garten", flood: "Hochwasser", clockshift: "Zeitumstellung", trophy: "Belohnung", rings: "Hochzeit", cone: "Einschulung", crescent: "Eid Mubarak", menorah: "Chanukka",
  }))("%s ← %s", (motif, title) => expect(motifOf(ev(title), hass)).toBe(motif));
  it("jeder Feiertag hat in jeder Sprache sein Bild, im Moment und im Countdown", () => {
    const data = readFileSync(join(__dirname, "../../custom_components/ambiframe/holiday_data.py"), "utf8");
    const all = [...data.matchAll(/^ {4}"(\w+)": \("\w+", \(([^)]*)\)/gm)].map((m) => [m[1], [...m[2].matchAll(/"([^"]+)"/g)].map((n) => n[1])] as const);
    expect(all.length).toBeGreaterThan(75);
    const none = all.flatMap(([, names]) => names).filter((n) => !motifOf(ev(n), hass));
    expect(none).toEqual([]);
    for (const n of [1, 2, 3, 4]) for (const name of all.find(([k]) => k === `advent${n}`)![1]) expect([motifOf(ev(name), hass), pictogramOf(undefined, name)]).toEqual([`advent${n}`, `wreath${n}`]);
    expect(["Silvester", "Nikolaus", "Oktoberfest", "Einschulung", "Muttertag"].map((n) => pictogramOf(undefined, n))).toEqual(["fireworks", "boot", "beer", "cone", "bouquet"]);
  });
  it("mehrere Tonnen stehen in ihren Farben da, der gelbe Sack ist ein Sack", () => {
    const two = wasteArt(["Bio und Papier rausstellen"]);
    expect(two).toEqual({ motif: "bins", tones: [BIN_COLORS.bio, BIN_COLORS.papier], sacks: [false, false] });
    expect(wasteArt(["Gelber Sack und Papier"])).toEqual({ motif: "bins", tones: [BIN_COLORS.gelb, BIN_COLORS.papier], sacks: [true, false] });
    expect(wasteArt(["Biotonne"]).motif).toBe("binbio");
    for (const [title, motif] of [["Baum- und Strauchschnitt", "garden"], ["Grünabfall", "garden"], ["Sperrgut", "bulky"], ["E-Schrott", "ewaste"], ["Recycling", undefined]]) expect(motifOf(ev(title!), hass), title).toBe(motif);
    expect(wasteArt(["Restmüll, Bio, Papier"]).tones).toHaveLength(3);
    expect(wasteArt(["Gelber Sack"]).motif).toBe("binsack");
    expect(wasteArt(["Mülltonnen rausstellen"]).tones).toEqual([]);
  });
  it("fest gewählte und genannte Tonnen behalten ihre Farbe, nur „Müll“ fragt den Müllkalender", () => {
    const soon = new Date(Date.now() + 864e5);
    const day = `${soon.getFullYear()}-${String(soon.getMonth() + 1).padStart(2, "0")}-${String(soon.getDate()).padStart(2, "0")}`;
    const states = { "calendar.muell": { entity_id: "calendar.muell", state: "off", attributes: { friendly_name: "Müll", message: "Papiertonne", all_day: true, start_time: `${day} 00:00:00` } } };
    const d = { hass: { states }, config: { design: {} }, eventText: () => "" };
    const views = new MomentViews(d as never) as unknown as { picture(e: EventConfig): unknown };
    const drawn = (title: string, extra: Partial<EventConfig> = {}) => {
      const box = document.createElement("div");
      render(views.picture(ev(title, extra)), box);
      const pic = box.querySelector<SVGElement>(".mart")!;
      return [pic.dataset.m, pic.getAttribute("style")?.includes(BIN_COLORS.papier) ?? false];
    };
    expect(drawn("Müll rausstellen")).toEqual(["binpaper", true]);
    expect(drawn("Food waste")).toEqual(["binbio", false]);
    expect(drawn("Müll rausstellen", { art: "binbio" })).toEqual(["binbio", false]);
    expect(drawn("Müll rausstellen", { art: "binsack" })).toEqual(["binsack", false]);
  });
  it("die eigene Wahl gewinnt", () => expect(motifOf(ev("Waschmaschine fertig", { art: "heart" }), hass)).toBe("heart"));
  it("jedes Motiv steht in der Bildauswahl unter genau einem Thema", () => {
    const listed = MOTIF_GROUPS.flatMap(([, ids]) => ids);
    expect([...listed].sort()).toEqual(Object.keys(MOTIFS).sort());
    for (const [name] of MOTIF_GROUPS) for (const lang of [EN, FR, NL]) expect(lang[name], name).toBeTruthy();
  });
  it("jedes Motiv ist benannt, übersetzt und passt ins Konfig-Format", () => {
    for (const [id, m] of Object.entries(MOTIFS)) {
      expect(isMotif(id) && !!m.name).toBe(true);
      for (const text of [m.name, m.open]) if (text) for (const lang of [EN, FR, NL]) expect(lang[text], `${id}: ${text}`).toBeTruthy();
      expect(id).toMatch(/^[a-z0-9_]{1,32}$/);
    }
  });
});

describe("Auftritt", () => {
  it("Klingeln ruhig, anderer Alarm dringend, Hinweise groß", () => {
    expect(lookOf(ev("a", { kind: "alarm" }), "bell", false)).toBe("stage");
    expect(lookOf(ev("a", { kind: "alarm" }), "leak", false)).toBe("urgent");
    expect(lookOf(ev("a"), undefined, false)).toBe("stage");
  });
  it("klassisch gilt für alle, der einzelne Moment hat Vorrang", () => {
    expect(lookOf(ev("a"), undefined, true)).toBe("card");
    expect(lookOf(ev("a", { kind: "alarm" }), "leak", true)).toBe("classic");
    expect(lookOf(ev("a", { info_layout: "edge" }), undefined, true)).toBe("edge");
    expect(lookOf(ev("a", { info_layout: "card" }), undefined, false)).toBe("card");
  });
  it("steht 12 Sekunden, bei viel Text länger, nie über 30", () => {
    expect(stageSecs("kurz")).toBe(12);
    expect(stageSecs("x".repeat(200))).toBe(22);
    expect(stageSecs("x".repeat(2000))).toBe(30);
  });
  it("weiße Schrift bleibt auf jeder Warnfarbe lesbar", () => {
    for (const c of ["#ff453a", "#ff9f0a", "#ffd60a", "#e5484d", "#c0392b", "#ff2d95", "#ff0000", "rgb(255, 120, 80)", "#fff", "kaputt"])
      expect(contrastOn("#ffffff", urgentColor(c))!, c).toBeGreaterThanOrEqual(6.4);
  });
});
