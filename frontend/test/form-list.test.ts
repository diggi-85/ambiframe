// @vitest-environment happy-dom
// Listen im Editor: Einträge als reiner Text (alte Konfigurationen) werden beim Bearbeiten nicht in Buchstaben zerlegt
import { expect, it } from "vitest";
import "../src/editor/form";
import type { AfForm } from "../src/editor/form";

it("bearbeitet Text-Einträge einer Liste als { value }", async () => {
  const form = document.createElement("af-form") as AfForm;
  form.fields = [{ key: "feeds", label: "Quellen", type: "list", fields: [{ key: "value", label: "Quelle", type: "text" }] }];
  form.value = { feeds: ["tagesschau"] };
  document.body.append(form);
  await form.updateComplete;
  const inner = form.shadowRoot!.querySelector("af-form") as AfForm;
  expect(inner.value).toEqual({ value: "tagesschau" });
  let saved: any;
  form.addEventListener("value-changed", (e) => (saved = (e as CustomEvent).detail.value));
  inner.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { value: "spiegel" } } }));
  expect(saved).toEqual({ feeds: [{ value: "spiegel" }] });
});

it("klappt ab drei Einträgen zu, mit Schalter im Kopf; ein neuer Eintrag steht offen", async () => {
  const form = document.createElement("af-form") as AfForm;
  form.fields = [{ key: "lines", label: "", type: "list", fields: [{ key: "enabled", label: "Zeigen", type: "boolean" }, { key: "text", label: "Text", type: "text" }] }];
  form.value = { lines: [{ text: "a" }, { text: "b" }, { text: "c", enabled: false }] };
  document.body.append(form);
  await form.updateComplete;
  const root = form.shadowRoot!;
  expect(root.querySelectorAll(".item").length).toBe(3);
  expect(root.querySelectorAll(".item af-form").length).toBe(0);
  let saved: any;
  form.addEventListener("value-changed", (e) => (saved = (e as CustomEvent).detail.value));
  const sw = root.querySelectorAll<HTMLInputElement>(".item .switch input")[2];
  sw.checked = true;
  sw.dispatchEvent(new Event("change"));
  expect(saved.lines[2]).toEqual({ text: "c", enabled: true });
  (root.querySelector("button.add") as HTMLButtonElement).click();
  await form.updateComplete;
  expect(root.querySelectorAll(".item.open").length).toBe(1);
  form.remove();
});

it("„Nur hier anders“: gemeinsamer Wert gesperrt, freigeben, eigenen Wert setzen und wieder entfernen", async () => {
  const form = document.createElement("af-form") as AfForm;
  form.fields = [{ key: "design.accent", label: "Akzent", type: "text" }];
  form.value = {};
  form.inherit = { design: { accent: "#ff0000" } };
  document.body.append(form);
  await form.updateComplete;
  const root = form.shadowRoot!;
  const input = () => root.querySelector<HTMLInputElement>(".field input")!;
  expect(root.querySelector(".field.locked")).toBeTruthy();
  expect(input().value).toBe("#ff0000");
  let saved: any = "none";
  form.addEventListener("value-changed", (e) => (saved = (e as CustomEvent).detail.value));
  (root.querySelector("button.scope") as HTMLButtonElement).click();
  await form.updateComplete;
  expect(root.querySelector(".field.locked")).toBeNull();
  expect(saved).toBe("none");
  input().value = "#00ff00";
  input().dispatchEvent(new Event("input"));
  expect(saved).toEqual({ design: { accent: "#00ff00" } });
  await form.updateComplete;
  (root.querySelector("button.scope.own") as HTMLButtonElement).click();
  await form.updateComplete;
  expect(saved.design?.accent).toBeUndefined();
  expect(root.querySelector(".field.locked")).toBeTruthy();
  form.remove();
});

it("„Nur hier anders“: abweichendes Feld trägt die Markierung, gemeinsames nicht", async () => {
  const form = document.createElement("af-form") as AfForm;
  form.fields = [
    { key: "mode", label: "Modus", type: "text" },
    { key: "theme", label: "Stil", type: "text" },
  ];
  form.inherit = { mode: "auto", theme: "ruhig" };
  form.value = { theme: "boho" };
  document.body.append(form);
  await form.updateComplete;
  const root = form.shadowRoot!;
  const own = root.querySelector('.field[data-key="theme"]')!;
  const same = root.querySelector('.field[data-key="mode"]')!;
  expect(own.classList.contains("own")).toBe(true);
  expect(own.querySelector(".scope.own")).toBeTruthy();
  expect(same.classList.contains("own")).toBe(false);
  expect(same.classList.contains("locked")).toBe(true);
  // der leise Knopf bleibt ein echter Knopf – per Tastatur erreichbar
  const btn = same.querySelector<HTMLButtonElement>(".scope:not(.own)")!;
  btn.click();
  await form.updateComplete;
  expect(root.querySelector('.field[data-key="mode"]')!.classList.contains("own")).toBe(true);
  form.remove();
});
