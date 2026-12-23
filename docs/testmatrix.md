# Testmatrix – Anforderungen und ihre Tests

Jede Anforderung verweist auf den Test, der sie belegt. Was hier ohne automatischen Test steht, gilt als **nicht
abgesichert** und wird vor einem Release von Hand geprüft.

Ausführen: `cd frontend && npm test` (Frontend) · `.venv/bin/python -m pytest` (Integration) ·
`cd frontend && npm run visual` (Bildvergleiche; nach bewusster Änderung am Aussehen `npm run visual:update`).

## Fotoquellen

| Anforderung | Test |
|---|---|
| Wikimedia: nur Querformat, Bildunterschrift aus Beschreibung und Urheber | `tests/test_photosources.py::test_wikimedia_*` |
| Kunst: nur gemeinfreie Gemälde im Querformat, Titel ohne Wikidata-Reste | `test_art_keeps_public_domain_landscape_only`, `test_google_link_and_art_title` |
| NASA: keine Diagramme, nur Bilder mit großer Fassung | `test_nasa_drops_diagrams_and_items_without_large_image` |
| Lorem Picsum: Querformat, Urheber genannt | `test_picsum_landscape_with_author_credit` |
| Beispielfotos ab Werk, nie mit Bildunterschrift | `test_samples_are_bundled_and_never_credited` |
| Ausfall eines Anbieters: letzte gute Liste bleibt | `test_failed_fetch_returns_last_good_list` |
| Unbekannte Quelle wird abgelehnt | `test_unknown_source_is_empty`, `tests/test_integration.py::test_placeholder_rejects_unknown_source` |
| Reihenfolge: eigene Fotos, Alben, Platzhalter nur ersatzweise oder untergemischt | `frontend/test/logic.test.ts` › Fotoquellen |

## Google-Fotos-Album

| Anforderung | Test |
|---|---|
| Fotos aus der Albumseite, jede Adresse einmal, ohne Bildunterschrift | `test_google_album_page` |
| Nur echte Freigabe-Links | `test_google_link_and_art_title`, `test_google_album_rejects_foreign_links` |
| Zwischenspeicher, nicht erreichbar → leer | `test_google_album_fetch_parses_and_caches`, `test_google_album_unreachable_returns_empty` |
| **Sicherheit:** Displays rufen nur eingetragene Alben ab | `test_google_album_only_when_configured` |
| Route zur Pendelzeit: Adressen umrechnen und merken, Verlauf von OSRM, Luftlinie bei Ausfall, unbekannter Start = Zuhause; Karte zeichnet sie ein | `tests/test_routes.py`, `widgets.test.ts` › Karte |
| **Sicherheit:** Strecken nur zu eingetragenen Reisezeit-Sensoren | `test_route_only_for_configured_sensors` |
| Google baut die Albumseite um: letzte Fotos bleiben, Hinweis unter Reparaturen, verschwindet von selbst | `test_google_album_changed_page_keeps_photos_and_raises_repair` |
| iCloud-Album nicht erreichbar → Hinweis unter Reparaturen | `test_icloud_album_unreachable_raises_repair` |

## Rechte

| Anforderung | Test |
|---|---|
| Konfiguration speichern, Standard, KI-Zusammenfassung, Vorversion nur für Admins | `test_non_admin_cannot_save`, `test_admin_only_commands` |
| Konten ohne Admin rendern nur gespeicherte Templates | `test_integration.py` › Templates |
| News nur aus fertigen oder eingetragenen Feeds | `test_news_only_fetches_known_feeds` |
| Erfundene Display-IDs legen keine Einträge oder Pause-Timer an | `test_unknown_display_ids_are_rejected` |

## Updates ohne Neuanfang

| Anforderung | Test |
|---|---|
| Konfiguration aus 0.6 lädt unverändert, Bing bleibt Bing | `test_older_config_loads_unchanged_after_update` |
| Bing an/aus → Platzhalter-Wahl, auch pro Display | `tests/test_validation.py::test_placeholder_sources_and_migration`, `test_display_own_design_sound_and_photos` |
| Studio speichert nur, was geändert wurde | `frontend/test/studio.test.ts` |
| Kamera später wieder zeigen: 30 min / 1 h auf diesem Gerät ohne Bild und Ton | `display.test.ts` › Kamera später wieder zeigen (mit Gegenprobe) |
| Wer war an der Tür: Standbild beim Auslösen, höchstens eins pro Minute, Links signiert, fremde Dateinamen abgelehnt; Widget zeigt Liste | `test_doorlog_records_snapshot_once_per_minute`, `test_snapshot_view_rejects_foreign_names`, `widgets.test.ts` › Wer war an der Tür? |
| Einblendungen wegwischen (Kamera, Musik, Hinweis, Klingel, Erinnerung): weit genug zur Seite schließt, zu kurz springt zurück, senkrecht bleibt Scrollen, Rückfragen nicht | `display.test.ts` › Einblendungen wegwischen |
| Dashboard beim Verlassen: Auswahl aus den Dashboards von HA, eigene Adresse bleibt; ohne Angabe das Standard-Dashboard des Benutzers („/“) | `studio-advanced.test.ts` › Dashboard beim Verlassen, `test_dashboard_defaults_to_users_own_default_dashboard` |
| Offenes Studio übernimmt Änderungen von anderswo; mit eigenen offenen Änderungen überschreibt es nur nach Rückfrage | `studio-advanced.test.ts` › Änderungen von anderswo |
| Bildschirm aus, wenn alle gewählten Personen weg sind; an, sobald jemand heimkommt; unbekannter Zustand zählt nicht als weg | `display.test.ts` › Bildschirm aus, `test_screen_off_when_everyone_is_away` |

## Studio und Seiteneditor

| Anforderung | Test |
|---|---|
| Seite gestalten im Studio, Rückgängig/Wiederholen | `studio.test.ts` › Seiteneditor und Rückgängig |
| Eingaben in einem Formular = ein Rückgängig-Schritt | `studio-advanced.test.ts` › Rückgängig |
| ⌘S/Strg+S speichert, Strg+Y wiederholt; Anzeige passend zum System | `studio-advanced.test.ts`, `logic.test.ts` › Tastenkürzel |
| YAML übernehmen, Ungültiges ablehnen | `studio-advanced.test.ts` › YAML |
| Eigene Stile speichern und anwenden | `studio-advanced.test.ts` › eigene Stile |
| Hinweis „Zeigen“ führt an die richtige Stelle | `studio-advanced.test.ts` › Hinweise |
| Eigene Töne im Studio | `studio.test.ts` › Tonbibliothek |
| Widgets platzieren, verschieben, Größe, Rand, löschen, duplizieren, einfügen, Vorlagen, Seiten-Import, Hochformat | `frontend/test/page-editor.test.ts` |
| Seite duplizieren: Kopie läuft dort, wo das Original läuft (direkt dahinter, gleiche Dauer und Bedingungen), sonst im aktuellen Display | `page-editor.test.ts` › Seite duplizieren |
| Moment jetzt auf einem echten Display zeigen: nur Admins, nur wenn verbunden, aus dem Entwurf; „Zuletzt …“ je Moment übersteht das Aufräumen der Liste | `tests/test_integration.py` › moment_on_real_display, `tests/test_history.py`, `studio-advanced.test.ts` › Moment auf einem echten Display |
| Grund für Neustarts (eigener Grund, Absturz, von außen, neu eingehängt) und Hinweis bei festem Takt | `health.test.ts` › Warum neu gestartet? |
| Assistent: Raum füllt Name, Profil, Anwesenheit und Raumlicht; Seiten und Momente nur mit passenden, lebenden Geräten; echte Vorschau | `wizard.test.ts` › füllt aus, was HA schon weiß |
| Diagnose ohne Album-Links, Passwörter, Adressen und eigene Texte, aber mit Aufbau und kaputten Entitäten | `tests/test_diagnostics.py` |

## Darstellung

| Anforderung | Test |
|---|---|
| Jeder Stil hat alle Farben hell und dunkel | `frontend/test/themes.test.ts` |
| Nur mitgelieferte Schriften, keine fehlenden Strichstärken | `themes.test.ts` |
| Zahlen aus der Titelschrift, Wörter aus der Textschrift | `themes.test.ts`, `logic.test.ts` › Zahlen in der Titelschrift |
| Frontend und Backend kennen dieselben Stile, Animationen, Quellen, Kartenstile | `themes.test.ts` › Stile insgesamt |
| Kachel-Stil pro Widget und Abstand | `display.test.ts` › Kachel-Stil, `test_validation.py::test_tile_look_card_style_and_gap` |
| Karte: Personen ausblenden (Ausschluss, nur Unterwegs), Namensschilder abschaltbar | `widgets.test.ts` › Karte, To-do, Pendelzeit |
| Karte: Ausschnitt passt alle ein, Personen am selben Ort als Stapel mit einem Schild, Zuhause eingezeichnet | `widgets.test.ts` › Karte, To-do, Pendelzeit |
| To-do: nur Offenes, Abhaken nach 4 s, vorher zurücknehmbar | `widgets.test.ts` › Karte, To-do, Pendelzeit |
| Pendelzeit: „losfahren bis“, Mehrzeit bei Verkehr, fehlender Sensor | `widgets.test.ts` › Karte, To-do, Pendelzeit |
| Tagesuhr: Tageszeit in Worten (auch an den Grenzen), Wochentag groß, eigene Wörter je Sprache | `widgets.test.ts` › Tagesuhr |
| Jahreszeiten: Ostern, Anlässe vor Jahreszeit | `logic.test.ts` › Jahreszeiten |
| E-Ink: keine Animation, keine Überblendung, kein Seitenwechsel-Effekt, Fotos in Graustufen | `display.test.ts` › E-Ink, `visual.mjs` zählt bewegte Elemente (muss 0 sein) |
| Zusammengelegte Stile (Gold → Ruhig, Minimal → Klar) laufen weiter – global, pro Display, in eigenen Stilen | `test_merged_styles_keep_working`, `themes.test.ts` › Zusammengelegte Stile |
| Lesbarkeit: jeder Stil hält hell und dunkel die Mindestkontraste für Zweittext, leisen Text und Akzent ein | `themes.test.ts` › Lesbarkeit aller Stile |
| Aussehen aller 35 Stile auf Zuhause, Wetter und Tagesvorschau – hell und dunkel (210 Bilder) – bleibt gleich (Uhrzeit und Zufall eingefroren) | `frontend/tools/visual.mjs`, Referenzbilder in `frontend/test/visual/` |
| Studio: Wiedergabe per Ziehen sortieren, Tagesband „Was läuft wann?“ (auch über Mitternacht), Hinweis auf verborgene Einstellungen | `studio-advanced.test.ts` › Wiedergabe sortieren, Was läuft wann?, Erweitert |
| Seiteneditor: Widget-Suche, Vorschau unter der Maus ändert nichts, Seite direkt aufs Display nehmen | `page-editor.test.ts` › Widget-Liste, Seite in die Wiedergabe aufnehmen |
| Laufband für Zuhause: nur bei zutreffender Zeile, „seit …“, Schwellen, „erst nach“, läuft ab drei Zeilen, steht im Videostream, pro Display abschaltbar | `display.test.ts` › Laufband für Zuhause |
| Nachrichten-Laufband über allen Seiten: unabhängig von der Seite, lädt nicht bei jedem Neuzeichnen, aus bei abgeschaltetem Laufband/Fernseher/Videostream | `display.test.ts` › Nachrichten-Laufband über allen Seiten |
| Laufband für Zuhause: Zeilen abschalten, auf Displays beschränken, Sammelzeile „alle schwachen Akkus“ (mit Ausnahmen), beide Bänder mischen (Zuhause-Zeilen laufen vorweg, am Fernseher bleibt es getrennt) | `display.test.ts` › Laufband für Zuhause: Zeilen wählen und mischen |
| Warnungen im Laufband: NINA- und DWD-Sensoren automatisch mit Text, Stufe und Ablaufzeit, ruhige Sensoren nicht, gewählte Entitäten, schwere Warnungen vor allen anderen Zeilen, Warnfarbe | `display.test.ts` › Warnungen im Laufband (DWD, NINA) |
| Laufband: Ereignis bleibt `hold` Minuten stehen (auch nach Neuladen bei Ein/Aus-Sensoren), Gruppen („{n} Fenster offen“, Mindestanzahl, Namen), Tipp öffnet/schließt die Einzelheiten (auch aus dem gemischten Band), abschaltbar global und pro Zeile, Warnungen mit vollem Text | `display.test.ts` › Laufband für Zuhause: stehen lassen, gruppieren, Einzelheiten |
| Laufband: Gruppen nach Bereich (doppelte einmal), Platzhalter im Text (Zustand, Attribut, andere Entität, Zeitpunkt als Uhrzeit, Unbekanntes bleibt sichtbar), Zustandslisten und „alle außer“, Zustände wie Home Assistant sie anzeigt | `display.test.ts` › Bereiche und Werte im Text, Zustände wählen |
| Laufband für Zuhause wie das Nachrichtenband: läuft nur, wenn der Text nicht passt, Tempo in px/s einstellbar | `display.test.ts` › Tempo und Laufen |
| Warnungen: neue NINA-Integration (Inhalt in eigenen Sensoren je Meldung), DWD, doppelte nur einmal, schwere zuerst, Widget zeigt alle offenen auch ohne Auswahl | `widgets.test.ts` › Warnungen (NINA alt und neu, DWD) |
| Studio erkennt eine neue Fassung auf dem Server: lädt ohne offene Änderungen frisch, sonst erst über „Speichern und neue Fassung laden“ | `studio-advanced.test.ts` › neue Fassung nach einem Update |
| Video-Nachrichten: neueste „tagesschau in 100 Sekunden“ aus den Player-Daten (bis 1280 px, Ausgabe-Zeit), stumm in Schleife, Schlagzeilen daneben, E-Ink nur Vorschaubild, ohne Ausgabe ein Hinweis; eigene Feeds im Nachrichtenband und im Video-Widget werden freigegeben | `widgets.test.ts` › Video-Nachrichten, `test_news.py` |
| Studio: Einstellung suchen (über alle Schritte, versteckte werden sichtbar, Sprung zum Feld), Wiedergabe per Finger sortieren (Ziel unter dem Finger, Lücken, Ränder) | `studio-advanced.test.ts` › Einstellung suchen, Wiedergabe per Finger sortieren |
| Laufbänder pro Seite ausblenden (ohne Nachrichten, ohne Zuhause, keine), gemischt bleibt Zuhause allein sichtbar; Backend prüft den Wert | `display.test.ts` › Laufbänder pro Seite ausblenden, `test_page_can_hide_tickers` |
| Video-Seite „weiter erst nach dem Video“: bleibt über die Dauer hinaus, schaltet beim Ende weiter, höchstens 5 Minuten, ohne Option feste Dauer; Video ohne Schleife meldet Ende auch bei Fehler | `display.test.ts` › weiter erst nach dem Video, `widgets.test.ts` |
| Neuladungen (Fully, Watchdog, Bildschirm an) lösen nie den Notfallmodus aus; nur Fehler im Ambiframe-Code und „keine Seite sichtbar“ | `panel.test.ts` › Neustart-Erkennung |
| Textgröße „aus der Ferne“ (+60 %, Kleingedrucktes entfällt), auch im Backend erlaubt | `display.test.ts` › Textgröße „aus der Ferne“, `test_readability_settings` |
| Zahlen, die sich bewegen: erkennt genau eine schlichte Zahl, lässt Uhrzeiten, Spannen und Tausenderpunkte in Ruhe; abschaltbar | `logic.test.ts` › Zahlen, die sich bewegen, `display.test.ts` › Textgröße „aus der Ferne“ |
| Live-Demo: Seitenrunde passt zur Beispielkonfiguration, keine fremden Adressen | `demo.test.ts` |
| 30-Sekunden-Tag der Demo: nur vorhandene Seiten, Schalter und Knöpfe; Antippen öffnet das Beispiel-Dashboard | `demo.test.ts` |
| Zwei Entfernungen: Hauptaussage je Seite, „Das Wichtigste“, Antippen zeigt erst die Kacheln, dann das Dashboard | `statement.test.ts`, `display.test.ts` |
| Ausgebaute Stile: jeder Aufbau gehört zu einem empfohlenen Stil, eigene Spaltenzahl geht vor | `statement.test.ts` › Ausgebaute Stile, Bilder `fern-<Stil>` |
| Langsames erstes Foto: Seite sofort da, Foto blendet nach, der Takt der Liste bleibt | `display.test.ts` › langsames erstes Foto |
| Alle Stile quer (hell/dunkel) und hoch gegen Referenzbilder; fehlt eine Referenz, schlägt der Lauf fehl | `npm run visual` (von Hand, `tools/visual.mjs`) |

## Noch ohne automatischen Test (vor Releases von Hand)

- Bildvergleiche für Seiten mit Fotos, Kamera und Regenradar (ändern sich von außen).
- Echtes geteiltes Google-Album: von Hand geprüft am 31.10.2026 (11 von 11 Fotos, volle Größe). Vor Releases erneut prüfen – Google kann den Seitenaufbau ändern.
- Erreichbarkeit der echten Anbieter (Wikimedia, NASA, Picsum).
- Geräte: iPad (HA-App-Karte), Android mit Fully, Fernseher per Videostream – von Hand geprüft am 10.11.2026. Vor Releases mit größeren Änderungen am Display erneut prüfen.
- Zählende Zahlen, wachsende Balken, Darstellung „Riesig“ und Fernseiten-Vorlagen: von Hand im Browser geprüft am 16.11.2026 (Zahl zählt 3 → 14, im Hintergrund-Tab steht sofort der echte Wert).
- Studio am Handy (375 px breit: Leiste, Schritte, Wiedergabe, Seiteneditor): von Hand geprüft am 14.11.2026.
- Studio im hellen HA-Theme (Übersicht, Momente, Seiteneditor, Assistent): von Hand geprüft am 10.11.2026.
