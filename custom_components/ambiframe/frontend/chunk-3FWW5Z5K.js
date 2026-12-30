import{g as v}from"./chunk-55Q64Y2L.js";import{a as g,g as e}from"./chunk-NGFWEYE5.js";import{e as l,f as p,j as f,m as u}from"./chunk-T2ZRBMVZ.js";var b={de:["qwertzuiop\xFC","asdfghjkl\xF6\xE4","yxcvbnm\xDF"],fr:["\xE9\xE8\xEA\xE0\xE7\xF9\xEE\xF4","azertyuiop","qsdfghjklm","wxcvbn\u2019"],en:["qwertyuiop","asdfghjkl","zxcvbnm\u2019"]},m=["1234567890","-/:;()\u20AC&@",".,?!+\u201C\u201D\u2019"],E=(a,{text:x="",back:i})=>{let[r,t]=[a.selectionStart??a.value.length,a.selectionEnd??a.value.length];return a.setRangeText(x,i&&r===t?Math.max(0,r-1):r,t,"end"),a.value},o=class extends u{constructor(){super(...arguments);this.start=!1;this.signs=!1}send(i){this.dispatchEvent(new CustomEvent("af-key",{detail:i})),this.shift=void 0}render(){let i=!this.signs&&(this.shift??this.start),r=this.signs?m:b[g()]??b.en,t=(n,d,c,s="")=>p`<button type="button" tabindex="-1" class=${s} aria-label=${d} @click=${c}>${n}</button>`;return p`<div @pointerdown=${n=>n.preventDefault()} @mousedown=${n=>n.preventDefault()}>
      ${r.map((n,d)=>{let c=d===r.length-1;return p`<div class="row">
          ${c&&!this.signs?t(v("back","up"),e("Gro\xDFbuchstaben"),()=>this.shift=!i,`wide ${i?"on":""}`):f}
          ${[...n].map(s=>{let h=i&&s!=="\xDF"?s.toLocaleUpperCase():s;return t(h,h,()=>this.send({text:h}))})}
          ${c?t("\u232B",e("L\xF6schen"),()=>this.send({back:!0}),"wide"):f}
        </div>`})}
      <div class="row">
        ${t(this.signs?"ABC":"123",this.signs?e("Buchstaben"):e("Zahlen und Zeichen"),()=>this.signs=!this.signs,"wide small")}
        ${t("",e("Leerzeichen"),()=>this.send({text:" "}),"space")}
        ${t(e("Ger\xE4tetastatur"),e("Ger\xE4tetastatur"),()=>this.send({native:!0}),"wide small own")}
      </div>
    </div>`}};o.properties={start:{type:Boolean},shift:{state:!0},signs:{state:!0}},o.styles=l`
    .row {
      display: flex;
      justify-content: center;
      gap: 6px;
      margin-top: 6px;
    }
    button {
      flex: 1 1 0;
      min-width: 0;
      max-width: 76px;
      height: 56px;
      display: grid;
      place-items: center;
      padding: 0;
      font: 500 24px/1 var(--af-sans);
      color: var(--af-ink);
      background: color-mix(in srgb, var(--af-ink) 8%, var(--af-bg));
      border: 1px solid var(--af-line);
      border-radius: min(var(--af-btn-radius, 10px), 10px);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
    }
    button:active,
    .on {
      background: color-mix(in srgb, var(--af-accent) 28%, var(--af-bg));
    }
    .wide {
      flex: 1.5 1 0;
      max-width: 130px;
    }
    .small {
      font-size: 17px;
      color: var(--af-ink-2);
    }
    .own {
      flex: 3 1 0;
      max-width: 170px;
    }
    .space {
      flex: 5 1 0;
      max-width: none;
    }
    svg {
      width: 22px;
      height: 22px;
    }
    .up {
      transform: rotate(90deg);
    }
  `;customElements.get("af-keys")||customElements.define("af-keys",o);var L=l`
  :host {
    display: block;
    flex: 1;
    min-height: 0;
    cursor: default;
  }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-width: 60px;
    min-height: 60px;
    padding: 0;
    box-sizing: border-box;
    font: inherit;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink);
    background: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
    border: 1px solid var(--af-line);
    border-radius: min(var(--af-btn-radius, 18px), 18px);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button svg {
    width: 26px;
    height: 26px;
  }
  button:active {
    background: color-mix(in srgb, var(--af-accent) 26%, var(--af-bg));
  }
  button:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 2px;
  }
  button.main {
    border-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-accent) 30%, var(--af-bg));
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  h3 {
    margin: 0;
    min-height: 60px;
    font-family: var(--af-display, var(--af-sans));
    font-size: calc(30px * var(--af-fs, 1));
    font-weight: var(--af-display-weight, 400);
    line-height: 1.15;
  }
  label {
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  input {
    width: 100%;
    min-height: 68px;
    box-sizing: border-box;
    padding: 0 20px;
    font: inherit;
    font-size: calc(28px * var(--af-fs, 1));
    color: var(--af-ink);
    caret-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
    border: 2px solid var(--af-accent);
    border-radius: min(var(--af-btn-radius, 16px), 16px);
    outline: none;
    user-select: text;
    -webkit-user-select: text;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    min-width: 0;
    min-height: 50px;
    padding: 0 16px;
    font-size: calc(18px * var(--af-fs, 1));
    border-radius: min(var(--af-btn-radius, 12px), 12px);
  }
  .chip.on {
    border-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-accent) 30%, var(--af-bg));
  }
  .ideas {
    align-content: flex-start;
    height: 50px;
    overflow: hidden;
  }
  :host(:not([portrait])) .ideas {
    flex: 1;
    min-height: 50px;
  }
  .ideas .chip {
    display: block;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 48px;
  }
  af-keys {
    margin-top: auto;
  }
`;export{E as a,L as b};
