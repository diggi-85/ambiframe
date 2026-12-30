// @vitest-environment happy-dom
// Jeder Text muss eine englische, niederländische und französische Übersetzung haben – sonst erscheint Deutsch
import { describe, expect, it, vi } from "vitest";
import { errText, lang, locale, resolveLang, setLang, t } from "../src/i18n";
import { EN } from "../src/i18n-en";
import { FR } from "../src/i18n-fr";
import { NL } from "../src/i18n-nl";
import { collectKeys } from "./i18n-keys";

describe("Übersetzung", () => {
  it("hat für jeden Text eine englische Fassung", () => {
    const missing = [...collectKeys()].filter((k) => !(k in EN)).sort();
    expect(missing, `Fehlende Übersetzungen:\n${missing.map((k) => JSON.stringify(k)).join(",\n")}`).toEqual([]);
  });

  it.each([
    ["Niederländisch", NL],
    ["Französisch", FR],
  ])("hat für jeden Text eine Fassung auf %s", (_name, dict) => {
    const missing = [...collectKeys()].filter((k) => !(k in dict)).sort();
    expect(missing, `Fehlende Übersetzungen:\n${missing.map((k) => JSON.stringify(k)).join(",\n")}`).toEqual([]);
  });

  it.each([
    ["Englisch", EN],
    ["Niederländisch", NL],
    ["Französisch", FR],
  ])("Platzhalter bleiben erhalten (%s)", (_name, dict) => {
    const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
    const bad = Object.entries(dict).filter(([de, other]) => ph(de) !== ph(other));
    expect(bad).toEqual([]);
  });

  it("wählt die Sprache: Einstellung vor HA-Benutzer, unbekannte Sprachen werden Englisch", async () => {
    expect(resolveLang("de", "en")).toBe("de");
    expect(resolveLang("auto", "de-AT")).toBe("de");
    expect(resolveLang(undefined, "fr")).toBe("fr");
    expect(resolveLang(undefined, "nl-BE")).toBe("nl");
    expect(resolveLang(undefined, "es")).toBe("en");
    await setLang("nl");
    expect(locale()).toBe("nl-NL");
    expect(t("vor {n} min", { n: 5 })).toBe("5 min geleden");
    await setLang("fr");
    expect(t("vor {n} min", { n: 5 })).toBe("il y a 5 min");
    await setLang("en");
    expect(lang()).toBe("en");
    expect(locale()).toBe("en-GB");
    expect(t("vor {n} min", { n: 5 })).toBe("5 min ago");
    setLang("de");
    expect(t("vor {n} min", { n: 5 })).toBe("vor 5 min");
  });

  it("übersetzt Fehler vom Server und versteht eine abgerissene Verbindung", async () => {
    await setLang("en");
    expect(errText({ code: "pin", message: "Die PIN fehlt oder stimmt nicht" })).toBe("The PIN is missing or wrong");
    expect(errText(new Error("Entity not found"))).toBe("Entity not found");
    expect(errText({ code: "unknown_error" })).toBe("unknown_error");
    for (const lost of [3, { type: "result", success: false, error: { code: 3, message: "Connection lost" } }]) expect(errText(lost)).toBe("Connection to Home Assistant lost");
    setLang("de");
  });

  it("zeichnet nach dem Laden eines Wörterbuchs alles neu, auch in Shadow-Roots", async () => {
    const host = document.createElement("div");
    const inner = Object.assign(document.createElement("span"), { requestUpdate: vi.fn() });
    host.attachShadow({ mode: "open" }).append(inner);
    document.body.append(host);
    vi.resetModules(); // frisches Modul: Niederländisch ist noch nicht geladen
    const fresh = await import("../src/i18n");
    const pending = fresh.setLang("nl");
    expect(fresh.t("vor {n} min", { n: 5 })).toBe("vor 5 min"); // bis dahin Deutsch
    await pending;
    expect(inner.requestUpdate).toHaveBeenCalled();
    expect(fresh.t("vor {n} min", { n: 5 })).toBe("5 min geleden");
    host.remove();
  });
});
