#!/bin/bash
# README-Mockups: tools/readme-mockups.sh <de|en> <Zielordner>
# Erst Rohbilder aus der Demo (frontend/dev/mock-shots/<lang>/, nicht im Repo), dann Geräterahmen drumherum
# (frontend/dev/readme-mockups.html) mit DPR 2. Braucht wie readme-shots.sh den Dev-Server auf 8765 und Chrome auf 9333.
set -e
L=$1; O=$2; S=$(dirname "$0"); R=$S/../dev/mock-shots/$L; mkdir -p "$O" "$R"
q() { [ "$L" = en ] && echo "$1&lang=en" || echo "$1"; }
n() { [ "$L" = en ] && echo "$2" || echo "$1"; }
snap() { node "$S/readme-snap.mjs" "$@" >/dev/null; }
DAY=2026-06-17   # ein Mittwoch im Sommer: hell am Morgen, Wochenend-Regel greift

# ───── Rohbilder (16:10 wie ein Tablet) ─────
TIME=${DAY}T09:41 snap "$R/photo.jpg" "$(q '&page=foto&photo=3&mode=dark')" "" 1600 1000
TIME=${DAY}T07:05 snap "$R/morning.jpg" "$(q '&page=tagesvorschau&mode=light')" "" 1600 1000
TIME=${DAY}T12:40 snap "$R/doorbell.jpg" "$(q '&page=foto&photo=1&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete; el.testEvent('klingel');" 1600 1000
TIME=${DAY}T16:10 snap "$R/later.jpg" "$(q '&page=foto&photo=2&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete; el.testEvent('waesche');" 1600 1000
# Für die Detail-Reihe kleiner gerendert, damit die Schrift im Mockup lesbar bleibt
TIME=${DAY}T16:10 snap "$R/later-big.jpg" "$(q '&page=foto&photo=2&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete; el.testEvent('waesche'); await new Promise((r)=>setTimeout(r,1500)); el.renderRoot.querySelector('[data-more]').click();" 1040 650
TIME=${DAY}T19:30 snap "$R/music.jpg" "$(q '&page=musik&cover&mode=dark')" "" 1600 1000
TIME=${DAY}T23:20 snap "$R/night.jpg" "$(q '&page=nacht&theme=nachtwache&mode=dark')" "" 1600 1000
# „Warum diese Seite?“: ohne feste Seite, mit ein paar Regeln in der Liste, damit es etwas zu erklären gibt
TIME=${DAY}T14:25 snap "$R/why.jpg" "$(q '&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete;
  const c=structuredClone(el.config); const d=c.displays.find((x)=>x.id==='wohnzimmer');
  d.playlist=[{page:'foto'},{page:'wetter',gap:45},{page:'zuhause',weekdays:['sat','sun']},{page:'muell',at:['07:30']}];
  el.config=c; await el.updateComplete; el.next(); el.next(); await el.updateComplete; el.menu=true; el.menuWhy=true;" 1040 650
snap "$R/history.jpg" "$(q '&view=studio')" "const st=window.ambiframeDev.el; st.view='versions';" 1040 650
TIME=${DAY}T09:41 snap "$R/studio.jpg" "$(q '&view=studio&studio=wohnzimmer&step=aussehen')" "" 1600 1000
TIME=${DAY}T09:41 DPR=2 snap "$R/studio-phone.jpg" "$(q '&view=studio&studio=wohnzimmer&step=aussehen')" "" 390 844

# Stile: dieselbe Wetterseite – Hausstil, die neuen, dann Klassiker quer durch
STYLES="signature:dark:Ambiframe papierschnitt:light:$(n Papierschnitt Paper%20cut) sternkarte:dark:$(n Sternkarte Star%20chart) farbfeld:light:$(n Farbfeld Colour%20field)
roehre:dark:$(n Röhre Tube) japandi:light:Japandi liquid:dark:Liquid%20Glass fallblatt:dark:$(n Fallblatt Split-flap)
bauhaus:light:Bauhaus swiss:light:Swiss%20Grid nachtwache:dark:$(n Nachtwache Night%20watch) bilderbuch:light:$(n Bilderbuch Picture%20book)"
list=""
for s in $STYLES; do
  IFS=: read -r id mode name <<<"$s"
  TIME=${DAY}T10:10 snap "$R/style-$id.jpg" "$(q "&page=wetter&theme=$id&mode=$mode")" "" 1600 1000
  list="$list${list:+,}$id:$name"
done

# ───── Mockups (1200 px breit, DPR 2 → 2400 px) ─────
M="http://127.0.0.1:8765/frontend/dev/readme-mockups.html?lang=$L"
mock() { DPR=2 Q=86 snap "$O/$1" "$M&kind=$2$4" "" 1200 "$3"; }
mock "$(n geraete devices)".jpg hero 640
mock "$(n ein-tag a-day)".jpg day 372
mock "$(n stile-raster styles-grid)".jpg styles 756 "&styles=$list"
mock "$(n studio-geraete studio-devices)".jpg studio 640
mock "$(n details details)".jpg details 362
echo "ok $O"
