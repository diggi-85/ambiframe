// happy-dom wirft bei shadowRoot.activeElement, wenn das fokussierte Element schon entfernt ist – Browser liefern dann null
const real = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, "activeElement")!.get!;
Object.defineProperty(ShadowRoot.prototype, "activeElement", {
  configurable: true,
  get() {
    try {
      return real.call(this);
    } catch {
      return null;
    }
  },
});
export {};
