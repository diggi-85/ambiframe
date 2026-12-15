// Einstieg: Schriften registrieren und alle Elemente laden (Widgets, Anzeige, Panels)
import { registerFonts } from "./fonts";
import { preloadLang } from "./i18n";
import "./widgets/registry";
import "./display/page";
import "./display/display";
import "./panel/display-panel";
import "./panel/editor"; // lädt das Studio erst, wenn das Panel geöffnet wird

registerFonts();
// Wörterbuch sofort holen – meist ist es da, bevor die Konfiguration ankommt (kein Top-Level-await: ältere WebViews)
void preloadLang();
