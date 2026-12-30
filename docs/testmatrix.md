# Testmatrix – Anforderungen und ihre Tests

Jede Anforderung verweist auf den Test, der sie belegt. Was hier ohne automatischen Test steht, gilt als **nicht
abgesichert** und wird vor einem Release von Hand geprüft.

Ausführen: `cd frontend && npm test` (Frontend) · `.venv/bin/python -m pytest` (Integration, läuft in der CI mit zwei
Fassungen von Home Assistant: `requirements_test.txt` und `requirements_test_new.txt`) ·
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
| Route zur Pendelzeit: Adressen umrechnen und merken, Verlauf von OSRM, Luftlinie bei Ausfall, unbekannter Start = Zuhause; passende Alternative und Wegbeschreibung (Straßen, Abbiegen, km); Karte zeichnet sie ein, Pendelzeit zeigt den Weg | `tests/test_routes.py`, `widgets.test.ts` › Karte |
| **Sicherheit:** Strecken nur zu eingetragenen Reisezeit-Sensoren | `test_route_only_for_configured_sensors` |
| Google baut die Albumseite um: letzte Fotos bleiben, Hinweis unter Reparaturen, verschwindet von selbst | `test_google_album_changed_page_keeps_photos_and_raises_repair` |
| iCloud-Album nicht erreichbar → Hinweis unter Reparaturen | `test_icloud_album_unreachable_raises_repair` |

## Rechte

| Anforderung | Test |
|---|---|
| Konfiguration speichern, Standard, KI-Zusammenfassung, Vorversion nur für Admins | `test_non_admin_cannot_save`, `test_admin_only_commands` |
| Konten ohne Admin rendern nur gespeicherte Templates | `test_integration.py` › Templates |
| „Nur ansehen“ sperrt Kacheln, Hinweise, Türantworten und Dashboard; Gäste, Kinder und Vorschau schalten keine Räume | `frontend/test/rooms.test.ts` |
| News nur aus fertigen oder eingetragenen Feeds | `test_news_only_fetches_known_feeds` |
| Erfundene Display-IDs legen keine Einträge oder Pause-Timer an | `test_unknown_display_ids_are_rejected` |

## Updates ohne Neuanfang

| Anforderung | Test |
|---|---|
| Neuinstallation in ein echtes, leeres Home Assistant: einrichten, alle Dateien erreichbar, Studio und Display zeigen etwas, speichern, neu starten, entfernen und wieder einrichten – die Seiten sind noch da, das Protokoll bleibt sauber | `scripts/fresh_install.py` (GitHub, zwei Fassungen von Home Assistant) |
| Update von der zuletzt veröffentlichten Fassung: keine Einstellung geht verloren, nichts schaltet sich von selbst ein | `scripts/fresh_install.py --old …` (GitHub) |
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
| Seite bearbeiten im Studio, Rückgängig/Wiederholen | `studio.test.ts` › Seiteneditor und Rückgängig |
| Suche findet „Dashboard“, „Kacheln“, „bearbeiten“; Link zum HA-Dashboard | `studio-advanced.test.ts` › Dashboard und Seiten finden |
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
| Ruhendes Display: mit „Antippen weckt“ (ab Werk aus) weckt eine Berührung sofort, auch ohne Melder; war es schwarz, löst der erste Tipp sonst nichts aus | `display.test.ts` › Antippen weckt es auch ohne Melder |
| Assistent: Raum füllt Name, Profil, Anwesenheit und Raumlicht; Seiten und Momente nur mit passenden, lebenden Geräten; echte Vorschau | `wizard.test.ts` › füllt aus, was HA schon weiß |
| Diagnose ohne Album-Links, Passwörter, Adressen und eigene Texte, aber mit Aufbau und kaputten Entitäten | `tests/test_diagnostics.py` |
| „Fehler melden“: nur Fassungen, Anzahlen und Browser-Meldungen, keine Namen, Entitäten, Adressen; die GitHub-Adresse enthält nur die Fassungen | `tests/test_bugreport.py`, `studio-tools.test.ts` › Fehler melden |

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
| Aussehen aller 41 Stile auf Zuhause, Wetter und Tagesvorschau, dazu Einzelseiten, Räume, Fotos in Szene, umgefärbte Stile, Fernansicht, Kalender, Familienseiten, PIN, Sprechen und das Jahresbild (584 Bilder), bleibt gleich (Uhrzeit und Zufall eingefroren) | `frontend/tools/visual.mjs`, Referenzbilder in `frontend/test/visual/` |
| Studio: Wiedergabe per Ziehen sortieren, alle Einstellungen sind immer zu sehen | `studio-advanced.test.ts` › Wiedergabe sortieren, Formulare zeigen alles |
| Ein Tag im Zeitraffer: Ablauf auf die Sekunde wie beim echten Display, Verlauf der letzten 24 Stunden, Grund für Seiten, die nicht kommen | `day.test.ts` |
| Ungespeichertes: Nachfrage beim Schließen, Entwurf nach einem Absturz, Liste der Änderungen | `studio-changes.test.ts` |
| Seiten suchen, Display kopieren, Aussehen auf gleiche Kacheln übertragen, zwei Stile vergleichen | `studio-tools.test.ts` |
| Seitenstatistik: Wechsel und Laufzeit je Display, zwei Geräte zählen nicht doppelt, 30 Tage, übersteht einen Neustart | `tests/test_stats.py`, `studio-tools.test.ts` › Seitenstatistik |
| Seiteneditor: Widget-Suche, Vorschau unter der Maus ändert nichts, Seite direkt aufs Display nehmen | `page-editor.test.ts` › Widget-Liste, Seite in die Wiedergabe aufnehmen |
| Laufband für Zuhause: nur bei zutreffender Zeile, „seit …“, Schwellen, „erst nach“, läuft ab drei Zeilen, steht im Videostream, pro Display abschaltbar | `display.test.ts` › Laufband für Zuhause |
| Nachrichten-Laufband über allen Seiten: unabhängig von der Seite, lädt nicht bei jedem Neuzeichnen, aus bei abgeschaltetem Laufband/Fernseher/Videostream | `display.test.ts` › Nachrichten-Laufband über allen Seiten |
| Tipps zu Ambiframe im Nachrichten-Laufband: aus ohne Option, alle n Minuten einer, zehn andere pro Tag, 200 in 20 Tagen, vier Sprachen, nur Beschriftungen, die es im Studio gibt; Antippen zeigt den Tipp statt der Leseansicht | `tips.test.ts`, `test_news_band_keeps_tips` |
| Laufband für Zuhause: Zeilen abschalten, auf Displays beschränken, Sammelzeile „alle schwachen Akkus“ (mit Ausnahmen), beide Bänder mischen (Zuhause-Zeilen laufen vorweg, am Fernseher bleibt es getrennt) | `display.test.ts` › Laufband für Zuhause: Zeilen wählen und mischen |
| Warnungen im Laufband: NINA- und DWD-Sensoren automatisch mit Text, Stufe und Ablaufzeit, ruhige Sensoren nicht, gewählte Entitäten, schwere Warnungen vor allen anderen Zeilen, Warnfarbe | `display.test.ts` › Warnungen im Laufband (DWD, NINA) |
| Laufband: Ereignis bleibt `hold` Minuten stehen (auch nach Neuladen bei Ein/Aus-Sensoren), Gruppen („{n} Fenster offen“, Mindestanzahl, Namen), Tipp öffnet/schließt die Einzelheiten (auch aus dem gemischten Band), abschaltbar global und pro Zeile, Warnungen mit vollem Text | `display.test.ts` › Laufband für Zuhause: stehen lassen, gruppieren, Einzelheiten |
| Laufband: Gruppen nach Bereich (doppelte einmal), Platzhalter im Text (Zustand, Attribut, andere Entität, Zeitpunkt als Uhrzeit, Unbekanntes bleibt sichtbar), Zustandslisten und „alle außer“, Zustände wie Home Assistant sie anzeigt | `display.test.ts` › Bereiche und Werte im Text, Zustände wählen |
| Laufband für Zuhause wie das Nachrichtenband: läuft nur, wenn der Text nicht passt, Tempo in px/s einstellbar | `display.test.ts` › Tempo und Laufen |
| Warnungen: neue NINA-Integration (Inhalt in eigenen Sensoren je Meldung), DWD, doppelte nur einmal, schwere zuerst, Widget zeigt alle offenen auch ohne Auswahl | `widgets.test.ts` › Warnungen (NINA alt und neu, DWD) |
| Studio erkennt eine neue Fassung auf dem Server: lädt ohne offene Änderungen frisch, sonst erst über „Speichern und neue Fassung laden“ | `studio-advanced.test.ts` › neue Fassung nach einem Update |
| Video-Nachrichten: 18 Sendungen (Podcast, Livestream, YouTube) oder eigene Adresse, nur eingetragene Adressen erlaubt, keine Verweise ins Heimnetz; stumm in Schleife, lange Sendungen setzen fort, YouTube nennt seine Herkunft und bleibt bei einem Fehler auf dem Vorschaubild; Schlagzeilen daneben, E-Ink nur Vorschaubild, ohne Ausgabe ein Hinweis; eigene Feeds im Nachrichtenband und im Video-Widget werden freigegeben | `widgets.test.ts` › Video-Nachrichten, `test_news.py` |
| Studio: Einstellung suchen (über alle Schritte, versteckte werden sichtbar, Sprung zum Feld), Wiedergabe per Finger sortieren (Ziel unter dem Finger, Lücken, Ränder) | `studio-advanced.test.ts` › Einstellung suchen, Wiedergabe per Finger sortieren |
| Laufbänder pro Seite ausblenden (ohne Nachrichten, ohne Zuhause, keine), gemischt bleibt Zuhause allein sichtbar; Backend prüft den Wert | `display.test.ts` › Laufbänder pro Seite ausblenden, `test_page_can_hide_tickers` |
| Video-Seite „weiter erst nach dem Video“: bleibt über die Dauer hinaus, schaltet beim Ende weiter, höchstens 5 Minuten, ohne Option feste Dauer; Video ohne Schleife meldet Ende auch bei Fehler | `display.test.ts` › weiter erst nach dem Video, `widgets.test.ts` |
| Neuladungen (Fully, Watchdog, Bildschirm an) lösen nie den Notfallmodus aus; nur Fehler im Ambiframe-Code und „keine Seite sichtbar“ | `panel.test.ts` › Neustart-Erkennung |
| Textgröße „aus der Ferne“ (+60 %, Kleingedrucktes entfällt), auch im Backend erlaubt | `display.test.ts` › Textgröße „aus der Ferne“, `test_readability_settings` |
| Zahlen, die sich bewegen: erkennt genau eine schlichte Zahl, lässt Uhrzeiten, Spannen und Tausenderpunkte in Ruhe; abschaltbar | `logic.test.ts` › Zahlen, die sich bewegen, `display.test.ts` › Textgröße „aus der Ferne“ |
| Live-Demo: Seitenrunde passt zur Beispielkonfiguration, keine fremden Adressen | `demo.test.ts` |
| Ventilator mit Stufen: Regler von Aus bis zur höchsten Stufe, eigene Skripte darunter, laufendes Skript leuchtet und lässt sich abbrechen | `rooms.test.ts` › Ventilator mit Stufen und eigenen Skripten |
| Räume bedienen: Vorschläge je Raum (Steckdosen und Player aus), Schalter/Ventilator/Musik, Rückgängig auch hinter Lichtgruppen, „Alles aus“, Nachtansicht, Kinder und Gäste, Hinweis-Vorlagen, Ersatz für fehlende Geräte; Bedienblatt in Karte, Balken, Ziffern und Symbolform des Stils, Balken folgt dem Regler | `rooms.test.ts`, `logic.test.ts`, `wizard.test.ts` |
| Heizung mit zwei Grenzen und Voreinstellungen, Rückfrage bei Szenen über mehrere Bereiche | `frontend/test/rooms.test.ts` |
| Bilderrahmen: Rahmenarten, Ken Burns je Seite, mehrere Fotos nacheinander | `frontend/test/photo-layout.test.ts`, `frontend/test/display.test.ts` |
| Fotos in Szene: sechs Inszenierungen laufen weiter, wenn sich Werte ändern; nie eine leere Fläche, nie ein Bild doppelt; „Zufällig“ wiederholt sich nicht; nachts, auf E-Ink und bei „weniger Bewegung“ still | `frontend/test/photo-scenes.test.ts`, Bildvergleich `szene-…` |
| Musik: Bühne nur mit nächstem Titel, sonst fließt das Cover; kein Springen beim Liedwechsel | `frontend/test/next-track.test.ts` |
| Termine groß: Kalenderblatt blättert bis zum Termin, Schrift nach Inhalt, zwei Spalten bei vielen, „normal“ = Liste | `frontend/test/widgets.test.ts` |
| Playlists aus Music Assistant: Befehl für Playlist, Radio und eigenen Player; nichts startet bei Kindern, Gästen ohne Erlaubnis, „Nur ansehen“, in der Vorschau und nach langem Drücken; Auswahl lädt alle Seiten | `playlists.test.ts` |
| 30-Sekunden-Tag der Demo: nur vorhandene Seiten, Schalter und Knöpfe; Antippen öffnet das Beispiel-Dashboard | `demo.test.ts` |
| Zwei Entfernungen: Hauptaussage je Seite, „Das Wichtigste“, Antippen zeigt erst die Kacheln, dann das Dashboard | `statement.test.ts`, `display.test.ts` |
| Ausgebaute Stile: jeder Aufbau gehört zu einem empfohlenen Stil, eigene Spaltenzahl geht vor | `statement.test.ts` › Ausgebaute Stile, Bilder `fern-<Stil>` |
| Langsames erstes Foto: Seite sofort da, Foto blendet nach, der Takt der Liste bleibt | `display.test.ts` › langsames erstes Foto |
| Alle Stile quer (hell/dunkel) und hoch gegen Referenzbilder; fehlt eine Referenz, schlägt der Lauf fehl | `npm run visual` (von Hand, `tools/visual.mjs`); auf GitHub nimmt `pictures.yml` die vorige und die neue Fassung auf und legt die Abweichungen zum Ansehen ab |

## Bedienen, Momente und Mitteilungen

| Anforderung | Test |
|---|---|
| Großansicht: ohne Angabe bleibt alles beim Alten, eigene Aktion geht vor, nie am Fernseher; Schloss, Alarm und Garage fragen nach | `detail.test.ts` |
| Foto nie wieder zeigen: gilt auf allen Displays und nach einem Neustart, feste Kennung statt wechselnder Adresse (iCloud, Google, Ordner), Auswahl bei mehreren Fotos, „Rückgängig“; nicht für Gäste, Kinder und „Nur ansehen“ | `test_hidden.py`, `test_places.py`, `test_photosources.py`, `logic.test.ts`, `display.test.ts` |
| Einführung in die Gesten: einmal je Gerät, nur was das Display wirklich darf; nie für Gäste, am Fernseher, in der Vorschau oder wenn sich das Gerät nichts merken kann | `rooms.test.ts` |
| Saugroboter in einzelne Räume: nur zugeordnete Bereiche, mehrere auf einmal; ohne Zuordnung bleibt die Kachel wie bisher | `rooms.test.ts` |
| Oft Benutztes zuerst: nur auf Wunsch, verblasst mit der Zeit, nichts rückt bei offenem Raum | `rooms.test.ts` |
| Seitenauswahl: Thema und Piktogramm aus dem Inhalt, „Jetzt passend“ höchstens vier, wenige Seiten ohne Themen, Gäste sehen keine privaten | `page-topics.test.ts`, `display.test.ts`, `test_page_topic_and_icon_for_the_page_chooser` |
| Mitteilung „Erledigt“ gilt auf allen Displays, eine weggewischte Klingel nur am Gerät | `display.test.ts` |
| PIN: nur auf dem Server geprüft und nie in der Konfiguration; Sperre nach Fehlversuchen; schützt Schloss, Tor, Alarm und den Weg aus Kinder- und Gäste-Modus; Zuschließen geht ohne | `pin.test.ts`, `tests/test_pin.py` |
| Feste Kacheln: Seite rückt zusammen, eigene Kachel der Seite geht vor, nachts und auf freien Fotoseiten weg; Sperrfläche im Editor | `fixed.test.ts` |
| Mehrere Seiten auf einmal: nur angefasste Einstellungen werden geschrieben | `bulk-pages.test.ts` |
| Kalender: Woche und Monat, mehrtägige Termine, Farben je Person, Eintragen und Löschen nur mit Erlaubnis | `calendar.test.ts` |
| Familie: Stundenplan mit wöchentlich wechselnden Fächern, Feiertagen und Ferien, Essensplan, Aufgaben mit Sternen, Wochendienst über den Jahreswechsel, neuer Name mit denselben Sternen; Einlösen nur mit Bedienen oder PIN | `family.test.ts`, `tests/test_family.py` |
| Sprechen: ab Werk aus, nur wo Bedienen erlaubt ist, nie für Gäste und Kinder; drei Wege (HA-App, Mikrofon, Tippen); das Mikrofon geht immer wieder aus | `voice.test.ts` |
| Seiten per Sprache: nur eingeschaltet, nur vorhandene Seiten, vier Sprachen; Display genannt, gerade besprochen, im selben Raum oder Nachfrage; Gäste und Kinder; Sätze folgen der Konfiguration | `test_voice.py`, `voice.test.ts` › Seiten per Sprache |
| Momente: Zeichnung zum Anlass, jeder Feiertag in vier Sprachen mit Bild, Tonnen und Säcke in ihren Farben, Auftritt ruhig/groß/dringend, „klassisch“ für alle oder einzeln | `moments.test.ts`, Bildvergleich `moment-` (Klingel, Wäsche, Wasser, Tonnen, Advent und Zahnarzt in 8 Stilen, quer und hoch) |
| Assistent für Momente: jede Vorlage einmal, Klingel als Ereignis, Wäsche nie über den Leistungssensor, Müll nach Tagen | `moment-wizard.test.ts` |
| Momente auf mehreren Displays: überall oder nur, wo jemand ist; Helligkeit nach Raumlicht | `presence.test.ts` |
| Klingel: Standbilder, bis das Video läuft; hängendes Video wird neu versucht | `camera-placeholder.test.ts` |
| Was ein Bereich der Seite verdeckt (Laufband, Musik, Kamera) zeigt der Seiteneditor | `zones.test.ts` |

## Musik und Nachrichten

| Anforderung | Test |
|---|---|
| Nächster Titel aus Music Assistant: nur wenn die Warteschlange zum laufenden Titel passt, sonst nichts; höchstens eine Abfrage je Titel und Minute | `next-track.test.ts` |
| Farben aus dem Cover, lesbarer Akzent hell und dunkel; Kachelgruppen | `cover.test.ts` |
| Jeder Stil folgt Cover, Foto, Palette und eigenem Ton, auch im Hintergrundbild; Schrift bleibt in jeder Palette lesbar, sanfte Töne werden nicht grell, E-Ink bleibt schwarz-weiß | `recolor.test.ts`, Bilder `farbe-…` |
| Farbauswahl im Studio: Paletten als Bilder, eigener Ton, „Folgt von selbst“, ein Display bleibt „wie entworfen“ | `studio.test.ts` › Farben |
| Nachrichtenquellen mischen, jeder Durchlauf bringt andere Meldungen; ruhige Bildbewegung je Bild | `news-interleave.test.ts`, `news-kenburns.test.ts` |
| Laufband-Zeile für beide Bänder gleich, Spur wird aufgeräumt | `ticker-lane.test.ts` |

## Widgets im Einzelnen

| Anforderung | Test |
|---|---|
| Jede Kachel kennt drei Dichten; alle bestehenden Größen bleiben „normal“ | `density.test.ts` |
| Jeder Stil zeichnet Wetter, Räume und Werte in eigener Form, nachts die Grundform | `forms.test.ts` |
| Energiefluss: Richtungen, fehlender Haus-Sensor, kW in W; Bilanz: Durchschnitt, Spitzenstunde, Raumklima | `energyflow.test.ts`, `balance.test.ts` |
| Haushaltsgeräte: Programmname; Zeichnungen erkennen das Gerät und bewegen sich nur im Betrieb | `appliance-program.test.ts`, `scenes.test.ts` |
| Sonne & Tageslicht: Auf- und Untergang, Tag- und Nachtlänge (Zeitumstellung, Polarkreis, Südhalbkugel), längster Tag und längste Nacht am richtigen Datum, jeder Teil einzeln abschaltbar, Ort von Zuhause, Person oder Koordinaten | `sunlight.test.ts` |
| Geräte-Kacheln, Schlagzeile, eigenes Rundum-Bild | `hometiles.test.ts`, `headline.test.ts`, `turntable.test.ts` |
| Feiertage: 14 Länder, Regionen, Brückentage, Schulferien, Ortszeit; Seite kommt nur, wenn es etwas gibt | `holidays.test.ts`, `tests/test_holiday.py` |
| Ortssuche und Fotos mit Ort und Datum | `tests/test_places.py` |
| Tageszitat je Sprache; Zusammenfassung und Abendrückblick nur über Gemini, übersteht Fehler | `tests/test_daily.py`, `tests/test_summary.py` |

## Bewegung

| Anforderung | Test |
|---|---|
| Seite geht vor Design, Design vor Stil; gleiche Widgets und gleicher Hintergrund bleiben beim Wechsel stehen | `motion.test.ts`, `display.test.ts` |
| Signatur je Stil: abschaltbar, nachts und bei „Still“ ohne Bewegung | `life.test.ts` |
| Bewegte Bilder: nur auf Wunsch, jeder Stil sein eigenes, jedes in jedem Stil, drei Stufen, nur Lage, Größe und Deckkraft bewegt, Sonne und Mond nach Auf- und Untergang | `life.test.ts`, `moving-pictures.test.ts` |
| Kacheln reagieren auf Zustandswechsel, nicht bei „Still“ | `react.test.ts` |

## Studio, Sprache, Betrieb

| Anforderung | Test |
|---|---|
| Alte Konfiguration geht unverändert durch jede Ansicht | `studio-roundtrip.test.ts`, `tests/test_update.py` |
| Stimmungen, Suche und „Für alle Displays“; Listen in Formularen, „Nur hier anders“ | `studio-guide.test.ts`, `form-list.test.ts` |
| Kachelpakete: Die erste Seite wartet kurz auf ihre Kacheln, der Rest kommt im Hintergrund; lässt sich ein Paket nicht laden, kommt die Seite trotzdem, das Display holt es nach und lädt sich nur neu, wenn das nichts hilft; keine Kachel rutscht zurück in den Start | `tiles.test.ts`, `code.test.ts` › Kachelpakete |
| Gas und Wasser neben dem Strom: Energie-Dashboard in alter und neuer Form, mehrere Tarife zusammen, Einheiten (m³, kWh, Liter, Gallonen), Kosten, Sonnenanteil ohne Eingespeistes; eigene Gruppen bleiben unverändert | `balance.test.ts` › Strom, Gas und Wasser aus dem Energie-Dashboard |
| Grafik schonen: nur, wenn das Gerät ruckelt und Stillstand hilft (zweimal gemessen), nie bei 30-Hz-Bildschirmen, Bildschirm aus oder eigener Wahl; gilt eine Woche; das Motiv bleibt stehen | `smooth.test.ts`, `life.test.ts` |
| Unser Jahr als Bild: Zeitraum mit Jahreswechsel, Verbrauch wie im Energie-Dashboard, Lücken statt Nullen, Zeitumstellung, Ausreißer, eine Abfrage am Tag, Fehler und fehlendes Energie-Dashboard | `year.test.ts`, Bildvergleich `jahr` |
| Assistent für Seiten: Vorschläge nur aus eindeutigen Geräten | `page-wizard.test.ts` |
| Teilen ohne Hausteile, fremde Entitäten zuordnen; Galerie-Einträge gültig; Neuinstallation ohne Fotos | `share.test.ts`, `tests/test_gallery.py` |
| Jeder Text in vier Sprachen | `i18n.test.ts` |
| Zahlen und Bilder der README stimmen | `readme-facts.test.ts` |
| Nach einem Neustart von Home Assistant kommen Wetter, Vorlagen und Listen von selbst wieder | `live.test.ts` |
| Fully als Bildschirmschoner einrichten und beim Entfernen zurückstellen | `tests/test_fully.py` |
| Videostream nur mit Freigabe und Token; Apple TV koppeln | `tests/test_stream.py`, `airplay-pair.test.ts`, `tests/test_airplay_pairing.py` |

## Noch ohne automatischen Test (vor Releases von Hand)

- Bildvergleiche für Seiten mit Fotos, Kamera und Regenradar (ändern sich von außen).
- Echtes geteiltes Google-Album: von Hand geprüft am 31.10.2026 (11 von 11 Fotos, volle Größe). Vor Releases erneut prüfen – Google kann den Seitenaufbau ändern.
- Erreichbarkeit der echten Anbieter (Wikimedia, NASA, Picsum).
- „Als Nächstes“ und „Erledigt gilt überall“ auf echten Geräten: bisher nur in Tests und Demo geprüft (Stand 25.12.2026).
- „Zeig mir das Wetter“ mit dem Satzerkenner von Home Assistant: läuft nur auf GitHub mit (Paket `hassil`), lokal prüft ein Nachbau die Satzvorlagen (Stand 27.12.2026).
- Sprechen mit echtem Mikrofon und echtem Sprachassistenten, Spracheingabe der HA-App, Bildschirm- und Gerätetastatur am Tablet: noch nicht auf Geräten geprüft (Stand 27.12.2026).
- Geräte: iPad (HA-App-Karte), Android mit Fully, Fernseher per Videostream – von Hand geprüft am 10.11.2026. Vor Releases mit größeren Änderungen am Display erneut prüfen.
- Zählende Zahlen, wachsende Balken, Darstellung „Riesig“ und Fernseiten-Vorlagen: von Hand im Browser geprüft am 16.11.2026 (Zahl zählt 3 → 14, im Hintergrund-Tab steht sofort der echte Wert).
- Studio am Handy (375 px breit: Leiste, Schritte, Wiedergabe, Seiteneditor): von Hand geprüft am 14.11.2026.
- Studio im hellen HA-Theme (Übersicht, Momente, Seiteneditor, Assistent): von Hand geprüft am 10.11.2026.
