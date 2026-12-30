#!/bin/bash
# README-Kacheln (Titelbild, Stile, Studio und Tag: tools/readme-mockups.sh): tools/readme-shots.sh <de|en> <Zielordner> – braucht den Dev-Server auf 8765 und Chrome mit --headless=new --remote-debugging-port=9333
L=$1; O=$2; S=$(dirname "$0"); mkdir -p $O
q() { [ "$L" = en ] && echo "$1&lang=en" || echo "$1"; }
n() { [ "$L" = en ] && echo "$2" || echo "$1"; }
snap() { node $S/readme-snap.mjs "$@"; }
title=$( [ "$L" = en ] && echo "Happy birthday, Mia!" || echo "Alles Gute, Mia!" )
sub=$( [ "$L" = en ] && echo "It’s Mia’s birthday today" || echo "Heute ist Mias Geburtstag" )

snap $O/$(n bilderrahmen photo-frame).jpg "$(q '&page=foto&photo=2&mode=light')"
snap $O/$(n klingel doorbell).jpg "$(q '&page=foto&photo=1&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete; el.testEvent('klingel');"
snap $O/$(n geburtstag birthday).jpg "$(q '&page=foto&photo=6&mode=dark')" "const el=window.ambiframeDev.el; await el.updateComplete; el.config={...el.config, events:[...el.config.events, {id:'fest',kind:'effect',effect:'confetti',title:'$title',where:'$sub',enabled:true}]}; await el.updateComplete; el.testEvent('fest');" 1600 900 motion
snap $O/$(n musik-cover music-cover).jpg "$(q '&page=musik&cover&mode=dark')"
snap $O/$(n wetter-polarlicht weather-aurora).jpg "$(q '&page=wetter&ambient=aurora&strength=3&mode=dark')" "" 1600 900 motion
snap $O/$(n wortuhr word-clock).jpg "$(q '&page=wortuhr&face=brass&mode=dark')"
snap $O/$(n uhren-fallblatt clocks-split-flap).jpg "$(q '&page=uhren&theme=fallblatt&mode=dark')"
snap $O/$(n alltag everyday).jpg "$(q '&page=extras&mode=light')"
snap $O/$(n waesche laundry).jpg "$(q '&page=waesche&mode=light')"
snap $O/$(n energie energy).jpg "$(q '&page=energie_bilanz&mode=dark')"
snap $O/$(n smart-home smart-home).jpg "$(q '&page=daheim&theme=daheim&mode=light')"
snap $O/$(n nachrichten news).jpg "$(q '&page=nachrichten&mode=dark')"
# Bedienen, Kalender, Jahresbild und Foto-Szene (je mit geänderter Demo-Seite; erst in eine Variable, sonst zerlegt das alte Bash von macOS die Klammern)
set_page() { echo "const el=window.ambiframeDev.el; await el.updateComplete; const c=structuredClone(el.config), p=c.pages.find((x)=>x.id==='$1'); $2 el.config=c; await el.updateComplete; await el.show(p,{}); $3"; }
js=$(set_page foto "c.displays=c.displays.map((d)=>({...d, touch:'control', room:'wohnzimmer'}));" "el.openRoom('wohnzimmer');")
snap $O/$(n bedienung control).jpg "$(q '&page=foto&photo=2&mode=dark&near')" "$js"
js=$(set_page ueberblick "p.widgets=[{id:'t',type:'agenda',x:0,y:0,w:12,h:8,show_if:[],options:{calendars:['calendar.familie','calendar.kinder','calendar.muell'],view:'week'}}];")
snap $O/$(n kalender calendar).jpg "$(q '&page=ueberblick&mode=light&near')" "$js"
js=$(set_page jahr "p.widgets[0].options={...p.widgets[0].options, colors:'warmth'};")
snap $O/$(n jahr year).jpg "$(q '&page=jahr&theme=papier&mode=light&near')" "$js"
js=$(set_page foto "p.background={type:'photo',layout:'prints',place_date:true};")
snap $O/$(n foto-abzuege photo-prints).jpg "$(q '&page=foto&mode=light&near')" "$js"

snap $O/$(n studio-momente studio-moments).jpg "$(q '&view=studio&studio=wohnzimmer&step=momente')" "const st=window.ambiframeDev.el; st.openEvent=st.draft.events[0].id; st.momentTab='was'; st.requestUpdate();" 1600 1000
# Studio am Handy: Reiter oben, Vorschau läuft mit
snap $O/$(n studio-handy studio-phone).jpg "$(q '&view=studio&studio=wohnzimmer&step=aussehen')" "" 390 844
snap $O/$(n seiteneditor page-editor).jpg "$(q '&view=studio')" "const st=window.ambiframeDev.el; st.openDisplay('wohnzimmer'); st.step='inhalte'; st.openPage('foto'); await st.updateComplete; const pe=st.renderRoot.querySelector('af-page-editor'); pe.widgetId=pe.page.widgets[0].id;" 1600 1000
