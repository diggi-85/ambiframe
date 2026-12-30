"""Feiertage: Regionen, Namen, kurze Erklärungen und Aktionstage – je Eintrag Deutsch, Englisch, Französisch, Niederländisch.

Die Termine der gesetzlichen Feiertage kommen aus der Bibliothek „holidays“; hier stehen nur die Texte dazu,
die besonderen Tage ohne frei (Regeln in holiday.py) und die Aktionstage („Heute ist Tag des …“).
"""

from __future__ import annotations

# Reihenfolge der Texte in jedem Tupel
LANGS = ("de", "en", "fr", "nl")

# Land → [(Kürzel, Name, Kürzel in „holidays“, Kürzel in OpenHolidays)]; leer = das Land kennt keine Unterschiede
REGIONS: dict[str, list[tuple[str, str, str | None, str | None]]] = {
    "DE": [
        (code, name, code, f"DE-{code}")
        for code, name in (
            ("BW", "Baden-Württemberg"), ("BY", "Bayern (mit Mariä Himmelfahrt)"), ("BE", "Berlin"), ("BB", "Brandenburg"),
            ("HB", "Bremen"), ("HH", "Hamburg"), ("HE", "Hessen"), ("MV", "Mecklenburg-Vorpommern"), ("NI", "Niedersachsen"),
            ("NW", "Nordrhein-Westfalen"), ("RP", "Rheinland-Pfalz"), ("SL", "Saarland"), ("SN", "Sachsen"),
            ("ST", "Sachsen-Anhalt"), ("SH", "Schleswig-Holstein"), ("TH", "Thüringen"),
        )
    ]
    + [("BY-E", "Bayern (ohne Mariä Himmelfahrt)", "BY", "DE-BY")],
    "AT": [
        ("1", "Burgenland", "1", "AT-BL"), ("2", "Kärnten", "2", "AT-KÄ"), ("3", "Niederösterreich", "3", "AT-NÖ"),
        ("4", "Oberösterreich", "4", "AT-OÖ"), ("5", "Salzburg", "5", "AT-SB"), ("6", "Steiermark", "6", "AT-SM"),
        ("7", "Tirol", "7", "AT-TI"), ("8", "Vorarlberg", "8", "AT-VA"), ("9", "Wien", "9", "AT-WI"),
    ],
    "CH": [
        (code, name, code, f"CH-{code}")
        for code, name in (
            ("AG", "Aargau"), ("AR", "Appenzell Ausserrhoden"), ("AI", "Appenzell Innerrhoden"), ("BL", "Basel-Landschaft"),
            ("BS", "Basel-Stadt"), ("BE", "Bern / Berne"), ("FR", "Fribourg / Freiburg"), ("GE", "Genève"), ("GL", "Glarus"),
            ("GR", "Graubünden"), ("JU", "Jura"), ("LU", "Luzern"), ("NE", "Neuchâtel"), ("NW", "Nidwalden"), ("OW", "Obwalden"),
            ("SH", "Schaffhausen"), ("SZ", "Schwyz"), ("SO", "Solothurn"), ("SG", "St. Gallen"), ("TI", "Ticino"),
            ("TG", "Thurgau"), ("UR", "Uri"), ("VS", "Valais / Wallis"), ("VD", "Vaud"), ("ZG", "Zug"), ("ZH", "Zürich"),
        )
    ],
    "LI": [],
    "LU": [],
    # Feiertage gelten im ganzen Land, die Schulferien je Sprachgemeinschaft
    "BE": [("NL", "Vlaanderen", None, "BE-NL"), ("FR", "Wallonie-Bruxelles", None, "BE-FR"), ("DE", "Ostbelgien", None, "BE-DE")],
    # Schulferien nach Region Noord, Midden, Zuid
    "NL": [("N", "Regio Noord", None, "NL-NO"), ("M", "Regio Midden", None, "NL-MI"), ("Z", "Regio Zuid", None, "NL-ZU")],
    # Schulferien nach Zone; Elsass und Mosel haben zwei Feiertage mehr
    "FR": [
        ("A", "Zone A", None, "FR-ZA"), ("B", "Zone B", None, "FR-ZB"), ("C", "Zone C", None, "FR-ZC"),
        ("AM", "Alsace-Moselle", "Alsace", "FR-ZB"), ("CO", "Corse", None, "FR-CO"), ("GP", "Guadeloupe", "GP", "FR-GP"),
        ("GY", "Guyane", "GY", "FR-GY"), ("MQ", "Martinique", "MQ", "FR-MQ"), ("YT", "Mayotte", "YT", "FR-YT"), ("RE", "La Réunion", "RE", "FR-RU"),
    ],
    "GB": [(c, n, c, None) for c, n in (("ENG", "England"), ("NIR", "Northern Ireland"), ("SCT", "Scotland"), ("WLS", "Wales"))],
    "IE": [],
    "US": [
        (c, n, c, None)
        for c, n in (
            ("AL", "Alabama"), ("AK", "Alaska"), ("AZ", "Arizona"), ("AR", "Arkansas"), ("CA", "California"), ("CO", "Colorado"),
            ("CT", "Connecticut"), ("DE", "Delaware"), ("DC", "District of Columbia"), ("FL", "Florida"), ("GA", "Georgia"),
            ("HI", "Hawaii"), ("ID", "Idaho"), ("IL", "Illinois"), ("IN", "Indiana"), ("IA", "Iowa"), ("KS", "Kansas"),
            ("KY", "Kentucky"), ("LA", "Louisiana"), ("ME", "Maine"), ("MD", "Maryland"), ("MA", "Massachusetts"),
            ("MI", "Michigan"), ("MN", "Minnesota"), ("MS", "Mississippi"), ("MO", "Missouri"), ("MT", "Montana"),
            ("NE", "Nebraska"), ("NV", "Nevada"), ("NH", "New Hampshire"), ("NJ", "New Jersey"), ("NM", "New Mexico"),
            ("NY", "New York"), ("NC", "North Carolina"), ("ND", "North Dakota"), ("OH", "Ohio"), ("OK", "Oklahoma"),
            ("OR", "Oregon"), ("PA", "Pennsylvania"), ("PR", "Puerto Rico"), ("RI", "Rhode Island"), ("SC", "South Carolina"),
            ("SD", "South Dakota"), ("TN", "Tennessee"), ("TX", "Texas"), ("UT", "Utah"), ("VT", "Vermont"), ("VA", "Virginia"),
            ("WA", "Washington"), ("WV", "West Virginia"), ("WI", "Wisconsin"), ("WY", "Wyoming"),
        )
    ],
    "CA": [
        (c, n, c, None)
        for c, n in (
            ("AB", "Alberta"), ("BC", "British Columbia"), ("MB", "Manitoba"), ("NB", "New Brunswick"),
            ("NL", "Newfoundland and Labrador"), ("NT", "Northwest Territories"), ("NS", "Nova Scotia"), ("NU", "Nunavut"),
            ("ON", "Ontario"), ("PE", "Prince Edward Island"), ("QC", "Québec"), ("SK", "Saskatchewan"), ("YT", "Yukon"),
        )
    ],
    "AU": [
        (c, n, c, None)
        for c, n in (
            ("ACT", "Australian Capital Territory"), ("NSW", "New South Wales"), ("NT", "Northern Territory"), ("QLD", "Queensland"),
            ("SA", "South Australia"), ("TAS", "Tasmania"), ("VIC", "Victoria"), ("WA", "Western Australia"),
        )
    ],
    "NZ": [
        (c, n, c, None)
        for c, n in (
            ("NTL", "Northland"), ("AUK", "Auckland"), ("WKO", "Waikato"), ("BOP", "Bay of Plenty"), ("GIS", "Gisborne"),
            ("HKB", "Hawke's Bay"), ("TKI", "Taranaki"), ("MWT", "Manawatū-Whanganui"), ("WGN", "Wellington"), ("TAS", "Tasman"),
            ("NSN", "Nelson"), ("MBH", "Marlborough"), ("WTC", "West Coast"), ("CAN", "Canterbury"), ("OTA", "Otago"),
            ("STL", "Southland"), ("CIT", "Chatham Islands"),
        )
    ],
}

# Region aus dem Standort: ISO-Kürzel von OpenStreetMap → eigenes Kürzel, wo beide verschieden sind
GEO: dict[str, dict[str, str]] = {
    "BE": {"VLG": "NL", "WAL": "FR", "BRU": "FR"},
    # Gelderland, Utrecht, Noord-Brabant … sind geteilt – hier steht der größere Teil, der Nutzer bestätigt
    "NL": {
        "DR": "N", "FL": "N", "FR": "N", "GR": "N", "NH": "N", "OV": "N",
        "UT": "M", "ZH": "M", "GE": "M", "LI": "Z", "NB": "Z", "ZE": "Z",
    },
    "FR": {
        "ARA": "A", "BFC": "A", "NAQ": "A",
        "HDF": "B", "GES": "B", "NOR": "B", "BRE": "B", "PDL": "B", "CVL": "B", "PAC": "B",
        "IDF": "C", "OCC": "C", "20R": "CO", "57": "AM", "67": "AM", "68": "AM", "6AE": "AM",
        "971": "GP", "972": "MQ", "973": "GY", "974": "RE", "976": "YT",
    },
}

type Texts = tuple[str, str, str, str]

# Feiertage und besondere Tage: Kürzel → (Motiv, Namen, Erklärungen)
FESTIVALS: dict[str, tuple[str, Texts, Texts]] = {
    "new_year": ("fireworks", ("Neujahr", "New Year's Day", "Jour de l'an", "Nieuwjaarsdag"), (
        "Der erste Tag des Jahres. Dass es am 1. Januar beginnt, geht auf den römischen Kalender zurück.",
        "The first day of the year. Starting it on 1 January goes back to the Roman calendar.",
        "Le premier jour de l'année. Le choix du 1er janvier remonte au calendrier romain.",
        "De eerste dag van het jaar. Dat het op 1 januari begint, gaat terug op de Romeinse kalender.")),
    "berchtold": ("party", ("Berchtoldstag", "Berchtold's Day", "Saint-Berthold", "Berchtoldsdag"), (
        "Schweizer Feiertag am Tag nach Neujahr, an dem man sich traditionell besucht und zusammen isst.",
        "A Swiss holiday on the day after New Year, traditionally spent visiting and eating together.",
        "Jour férié suisse au lendemain du Nouvel An, où l'on se rend visite et mange ensemble.",
        "Zwitserse feestdag na nieuwjaar, waarop men elkaar van oudsher bezoekt en samen eet.")),
    "epiphany": ("crown", ("Heilige Drei Könige", "Epiphany", "Épiphanie", "Driekoningen"), (
        "Erinnert an die Weisen aus dem Morgenland. Vielerorts ziehen Sternsinger von Haus zu Haus.",
        "Recalls the wise men from the East who followed the star to Bethlehem.",
        "Rappelle la visite des Rois mages. On partage la galette et on tire les rois.",
        "Herinnert aan de wijzen uit het Oosten. Kinderen gaan op sommige plaatsen zingend langs de deuren.")),
    "good_friday": ("candle", ("Karfreitag", "Good Friday", "Vendredi saint", "Goede Vrijdag"), (
        "Christen gedenken der Kreuzigung Jesu. Es ist ein stiller Tag.",
        "Christians remember the crucifixion of Jesus. It is a quiet day.",
        "Les chrétiens commémorent la crucifixion de Jésus. C'est un jour de recueillement.",
        "Christenen herdenken de kruisiging van Jezus. Het is een stille dag.")),
    "holy_saturday": ("egg", ("Karsamstag", "Easter Saturday", "Samedi saint", "Stille Zaterdag"), (
        "Der Tag zwischen Karfreitag und Ostern.",
        "The day between Good Friday and Easter Sunday.",
        "Le jour entre le Vendredi saint et Pâques.",
        "De dag tussen Goede Vrijdag en Pasen.")),
    "easter": ("egg", ("Ostersonntag", "Easter Sunday", "Pâques", "Eerste paasdag"), (
        "Christen feiern die Auferstehung Jesu. Ostern liegt auf dem ersten Sonntag nach dem Frühlingsvollmond.",
        "Christians celebrate the resurrection of Jesus. Easter falls on the first Sunday after the spring full moon.",
        "Les chrétiens fêtent la résurrection de Jésus. Pâques tombe le premier dimanche après la pleine lune de printemps.",
        "Christenen vieren de opstanding van Jezus. Pasen valt op de eerste zondag na de volle maan in de lente.")),
    "easter_monday": ("egg", ("Ostermontag", "Easter Monday", "Lundi de Pâques", "Tweede paasdag"), (
        "Der zweite Ostertag – für viele Zeit für Familie, Eiersuche und einen Spaziergang.",
        "The day after Easter Sunday – for many a time for family, egg hunts and a walk.",
        "Le lendemain de Pâques, souvent consacré à la famille et à la chasse aux œufs.",
        "De dag na paaszondag – voor velen tijd voor familie, eieren zoeken en een wandeling.")),
    "labour_day": ("maypole", ("Tag der Arbeit", "Labour Day", "Fête du Travail", "Dag van de Arbeid"), (
        "Geht auf den Kampf um den Achtstundentag zurück, der 1886 in Chicago begann.",
        "Goes back to the fight for the eight-hour day that peaked in Chicago in 1886.",
        "Née de la lutte pour la journée de huit heures, lancée à Chicago en 1886.",
        "Gaat terug op de strijd voor de achturige werkdag, die in 1886 in Chicago begon.")),
    "labour_day_autumn": ("flag", ("Tag der Arbeit", "Labour Day", "Fête du Travail", "Dag van de Arbeid"), (
        "Ehrt die Leistung der arbeitenden Menschen und ihrer Gewerkschaften.",
        "Honours working people and the labour movement.",
        "Rend hommage aux travailleurs et au mouvement syndical.",
        "Eert de werkende mensen en hun vakbonden.")),
    "ascension": ("sun", ("Christi Himmelfahrt", "Ascension Day", "Ascension", "Hemelvaartsdag"), (
        "40 Tage nach Ostern feiern Christen die Rückkehr Jesu in den Himmel – immer an einem Donnerstag.",
        "Forty days into Easter, Christians mark the ascent of Jesus into heaven – always on a Thursday.",
        "Quarante jours après Pâques, les chrétiens célèbrent la montée de Jésus au ciel, toujours un jeudi.",
        "Veertig dagen na Pasen vieren christenen dat Jezus naar de hemel ging – altijd op een donderdag.")),
    "whit_sunday": ("dove", ("Pfingstsonntag", "Whit Sunday", "Pentecôte", "Eerste pinksterdag"), (
        "50 Tage nach Ostern: das Fest des Heiligen Geistes und der Ursprung der Kirche.",
        "Fifty days into Easter: the feast of the Holy Spirit, seen as the birth of the Church.",
        "Cinquante jours après Pâques : la fête de l'Esprit saint et la naissance de l'Église.",
        "Vijftig dagen na Pasen: het feest van de Heilige Geest en het begin van de kerk.")),
    "whit_monday": ("dove", ("Pfingstmontag", "Whit Monday", "Lundi de Pentecôte", "Tweede pinksterdag"), (
        "Der zweite Pfingsttag. Er beschließt das verlängerte Wochenende im späten Frühling.",
        "The day after Whit Sunday, closing a long weekend in late spring.",
        "Le lendemain de la Pentecôte, qui prolonge le week-end à la fin du printemps.",
        "De tweede pinksterdag, het slot van een lang weekend in het late voorjaar.")),
    "corpus_christi": ("flower", ("Fronleichnam", "Corpus Christi", "Fête-Dieu", "Sacramentsdag"), (
        "Katholisches Fest 60 Tage nach Ostern, oft mit Prozessionen und Blumenteppichen.",
        "A Catholic feast 60 days after Easter, often with processions and carpets of flowers.",
        "Fête catholique 60 jours après Pâques, souvent avec processions et tapis de fleurs.",
        "Katholiek feest 60 dagen na Pasen, vaak met processies en bloementapijten.")),
    "assumption": ("flower", ("Mariä Himmelfahrt", "Assumption Day", "Assomption", "Maria-Tenhemelopneming"), (
        "Katholiken feiern die Aufnahme Marias in den Himmel, mancherorts mit geweihten Kräutersträußen.",
        "Catholics celebrate Mary being taken up into heaven.",
        "Les catholiques célèbrent l'élévation de Marie au ciel.",
        "Katholieken vieren dat Maria in de hemel werd opgenomen.")),
    "unity_de": ("berlin", ("Tag der Deutschen Einheit", "German Unity Day", "Jour de l'Unité allemande", "Dag van de Duitse eenheid"), (
        "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei – Deutschland war wieder vereint.",
        "On 3 October 1990 East Germany joined the Federal Republic and the country was reunited.",
        "Le 3 octobre 1990, la RDA rejoint la République fédérale : l'Allemagne est réunifiée.",
        "Op 3 oktober 1990 sloot de DDR zich aan bij de Bondsrepubliek en was Duitsland herenigd.")),
    "reformation": ("book", ("Reformationstag", "Reformation Day", "Fête de la Réformation", "Hervormingsdag"), (
        "1517 veröffentlichte Martin Luther seine 95 Thesen – der Beginn der Reformation.",
        "In 1517 Martin Luther published his 95 theses, the start of the Reformation.",
        "En 1517, Martin Luther publie ses 95 thèses : c'est le début de la Réforme.",
        "In 1517 maakte Maarten Luther zijn 95 stellingen bekend, het begin van de Reformatie.")),
    "all_saints": ("candle", ("Allerheiligen", "All Saints' Day", "Toussaint", "Allerheiligen"), (
        "Gedenktag für alle Heiligen. Viele Familien besuchen die Gräber und stellen Lichter auf.",
        "A day for all saints. Many families visit graves and light candles.",
        "Fête de tous les saints. Beaucoup de familles fleurissent les tombes.",
        "Gedenkdag voor alle heiligen. Veel families bezoeken de graven.")),
    "repentance": ("candle", ("Buß- und Bettag", "Repentance and Prayer Day", "Jour de pénitence et de prière", "Boete- en gebedsdag"), (
        "Evangelischer Feiertag zur Besinnung, am Mittwoch vor dem Ewigkeitssonntag. Frei ist er nur noch in Sachsen.",
        "A Protestant day of reflection in November. Only Saxony still has the day off.",
        "Jour de réflexion protestant en novembre, encore férié uniquement en Saxe.",
        "Protestantse dag van bezinning in november, alleen in Saksen nog een vrije dag.")),
    "immaculate": ("star", ("Mariä Empfängnis", "Immaculate Conception", "Immaculée Conception", "Onbevlekte Ontvangenis"), (
        "Katholisches Fest: Maria kam nach dem Glauben der Kirche ohne Erbsünde zur Welt.",
        "A Catholic feast: the Church holds that Mary was conceived without original sin.",
        "Fête catholique : selon l'Église, Marie a été conçue sans le péché originel.",
        "Katholiek feest: volgens de kerk werd Maria zonder erfzonde ontvangen.")),
    "christmas_eve": ("tree", ("Heiligabend", "Christmas Eve", "Réveillon de Noël", "Kerstavond"), (
        "Der Abend vor Weihnachten – in vielen Familien der Moment für Baum, Essen und Bescherung.",
        "The evening before Christmas – for many families the moment for the tree and a festive meal.",
        "La veille de Noël : pour beaucoup de familles, le moment du repas de fête.",
        "De avond voor Kerstmis – voor veel families tijd voor de boom en een feestelijk diner.")),
    "christmas": ("tree", ("Erster Weihnachtstag", "Christmas Day", "Noël", "Eerste kerstdag"), (
        "Christen feiern die Geburt Jesu. Für viele ist es das wichtigste Familienfest des Jahres.",
        "Christians celebrate the birth of Jesus. For many it is the biggest family day of the year.",
        "Les chrétiens célèbrent la naissance de Jésus. Pour beaucoup, c'est la grande fête de famille.",
        "Christenen vieren de geboorte van Jezus. Voor velen is het hét familiefeest van het jaar.")),
    "boxing_day": ("gift", ("Zweiter Weihnachtstag", "Boxing Day", "Lendemain de Noël", "Tweede kerstdag"), (
        "Der Tag nach Weihnachten, zugleich der Gedenktag des heiligen Stephanus.",
        "The day after Christmas, also Saint Stephen's Day. Its name recalls the boxes once given to servants and tradespeople.",
        "Le lendemain de Noël, qui est aussi la Saint-Étienne.",
        "De dag na Kerstmis, ook de feestdag van de heilige Stefanus.")),
    "new_years_eve": ("fireworks", ("Silvester", "New Year's Eve", "Saint-Sylvestre", "Oudejaarsavond"), (
        "Der letzte Tag des Jahres. Um Mitternacht beginnt das neue.",
        "The last day of the year. At midnight the new one begins.",
        "Le dernier jour de l'année. À minuit commence la nouvelle.",
        "De laatste dag van het jaar. Om middernacht begint het nieuwe.")),
    "womens_day": ("bouquet", ("Internationaler Frauentag", "International Women's Day", "Journée internationale des droits des femmes", "Internationale Vrouwendag"), (
        "Seit 1911 ein Tag für die Rechte der Frauen und die Gleichstellung.",
        "Since 1911 a day for women's rights and equality.",
        "Depuis 1911, une journée pour les droits des femmes et l'égalité.",
        "Sinds 1911 een dag voor vrouwenrechten en gelijkheid.")),
    "childrens_day_de": ("balloons", ("Weltkindertag", "World Children's Day", "Journée mondiale de l'enfance", "Wereldkinderdag"), (
        "Ein Tag für die Rechte und Wünsche der Kinder. In Deutschland und Österreich wird er am 20. September begangen.",
        "A day for the rights and wishes of children, kept on 20 September in Germany and Austria.",
        "Une journée pour les droits des enfants, célébrée le 20 septembre en Allemagne et en Autriche.",
        "Een dag voor de rechten van kinderen, in Duitsland en Oostenrijk op 20 september.")),
    "st_joseph": ("home", ("Josefstag", "Saint Joseph's Day", "Saint-Joseph", "Sint-Jozef"), (
        "Gedenktag des heiligen Josef, Schutzpatron der Handwerker und Familien.",
        "The feast of Saint Joseph, patron of craftspeople and families.",
        "Fête de saint Joseph, patron des artisans et des familles.",
        "Feestdag van de heilige Jozef, patroon van ambachtslieden en gezinnen.")),
    "national_AT": ("flag", ("Nationalfeiertag", "Austrian National Day", "Fête nationale autrichienne", "Oostenrijkse nationale feestdag"), (
        "Am 26. Oktober 1955 beschloss Österreich seine immerwährende Neutralität.",
        "On 26 October 1955 Austria declared its permanent neutrality.",
        "Le 26 octobre 1955, l'Autriche a proclamé sa neutralité permanente.",
        "Op 26 oktober 1955 verklaarde Oostenrijk zich blijvend neutraal.")),
    "national_CH": ("flag", ("Schweizer Bundesfeier", "Swiss National Day", "Fête nationale suisse", "Zwitserse nationale feestdag"), (
        "Erinnert an den Bundesbrief von Anfang August 1291. Gefeiert wird mit Höhenfeuern und Lampions.",
        "Recalls the Federal Charter of early August 1291, celebrated with bonfires and lanterns.",
        "Rappelle le Pacte fédéral du début août 1291, fêté avec des feux et des lampions.",
        "Herinnert aan het verbond van begin augustus 1291, gevierd met vuren en lampionnen.")),
    "national_BE": ("flag", ("Belgischer Nationalfeiertag", "Belgian National Day", "Fête nationale belge", "Nationale feestdag van België"), (
        "Am 21. Juli 1831 legte Leopold I. als erster König der Belgier den Eid ab.",
        "On 21 July 1831 Leopold I took the oath as first King of the Belgians.",
        "Le 21 juillet 1831, Léopold Ier prête serment comme premier roi des Belges.",
        "Op 21 juli 1831 legde Leopold I de eed af als eerste koning der Belgen.")),
    "national_LU": ("flag", ("Luxemburger Nationalfeiertag", "Luxembourg National Day", "Fête nationale luxembourgeoise", "Nationale feestdag van Luxemburg"), (
        "Gefeiert wird offiziell der Geburtstag des Großherzogs, unabhängig vom echten Datum.",
        "Officially celebrates the Grand Duke's birthday, whatever the actual date.",
        "On célèbre officiellement l'anniversaire du grand-duc, quelle que soit la date réelle.",
        "Officieel wordt de verjaardag van de groothertog gevierd, los van de echte datum.")),
    "national_FR": ("fireworks", ("Französischer Nationalfeiertag", "Bastille Day", "Fête nationale", "Franse nationale feestdag"), (
        "Erinnert an den Sturm auf die Bastille 1789 und das Föderationsfest ein Jahr später.",
        "Recalls the storming of the Bastille in 1789 and the Fête de la Fédération a year later.",
        "Rappelle la prise de la Bastille en 1789 et la fête de la Fédération un an plus tard.",
        "Herinnert aan de bestorming van de Bastille in 1789 en het Federatiefeest een jaar later.")),
    "victory_1945": ("candle", ("Tag des Sieges 1945", "Victory in Europe Day", "Victoire 1945", "Dag van de overwinning 1945"), (
        "Am 8. Mai 1945 endete der Zweite Weltkrieg in Europa.",
        "On 8 May 1945 the Second World War ended in Europe.",
        "Le 8 mai 1945, la Seconde Guerre mondiale prend fin en Europe.",
        "Op 8 mei 1945 eindigde de Tweede Wereldoorlog in Europa.")),
    "armistice": ("poppy", ("Waffenstillstand 1918", "Armistice Day", "Armistice de 1918", "Wapenstilstand 1918"), (
        "Am 11. November 1918 um 11 Uhr schwiegen im Ersten Weltkrieg die Waffen.",
        "At 11 a.m. on 11 November 1918 the guns of the First World War fell silent.",
        "Le 11 novembre 1918 à 11 heures, les armes de la Première Guerre mondiale se taisent.",
        "Op 11 november 1918 om 11 uur zwegen de wapens van de Eerste Wereldoorlog.")),
    "abolition": ("dove", ("Tag der Abschaffung der Sklaverei", "Abolition of Slavery Day", "Abolition de l'esclavage", "Dag van de afschaffing van de slavernij"), (
        "Erinnert an das Ende der Sklaverei in den französischen Kolonien 1848.",
        "Marks the end of slavery in the French colonies in 1848.",
        "Commémore la fin de l'esclavage dans les colonies françaises en 1848.",
        "Herdenkt het einde van de slavernij in de Franse koloniën in 1848.")),
    "kings_day": ("crown", ("Königstag", "King's Day", "Fête du Roi", "Koningsdag"), (
        "Die Niederlande feiern den Geburtstag von König Willem-Alexander – in Orange und mit Flohmärkten.",
        "The Netherlands celebrate King Willem-Alexander's birthday, in orange and with street markets.",
        "Les Pays-Bas fêtent l'anniversaire du roi Willem-Alexander, en orange et avec des brocantes.",
        "Nederland viert de verjaardag van koning Willem-Alexander, in het oranje en met vrijmarkten.")),
    "remembrance_nl": ("candle", ("Totengedenken", "Remembrance of the Dead", "Commémoration des morts", "Dodenherdenking"), (
        "Um 20 Uhr halten die Niederlande zwei Minuten Stille für die Opfer von Krieg und Friedenseinsätzen.",
        "At 8 p.m. the Netherlands observe two minutes' silence for victims of war and peace missions.",
        "À 20 heures, les Pays-Bas observent deux minutes de silence pour les victimes de guerre.",
        "Om 20.00 uur is Nederland twee minuten stil voor de slachtoffers van oorlog en vredesmissies.")),
    "liberation_nl": ("dove", ("Befreiungstag", "Liberation Day", "Jour de la Libération", "Bevrijdingsdag"), (
        "Die Niederlande feiern das Ende der deutschen Besatzung 1945.",
        "The Netherlands celebrate the end of the German occupation in 1945.",
        "Les Pays-Bas fêtent la fin de l'occupation allemande en 1945.",
        "Nederland viert het einde van de Duitse bezetting in 1945.")),
    "europe_day": ("globe", ("Europatag", "Europe Day", "Journée de l'Europe", "Europadag"), (
        "Am 9. Mai 1950 schlug Robert Schuman die Gemeinschaft vor, aus der die EU entstand.",
        "On 9 May 1950 Robert Schuman proposed the community that grew into the EU.",
        "Le 9 mai 1950, Robert Schuman propose la communauté qui deviendra l'UE.",
        "Op 9 mei 1950 stelde Robert Schuman de gemeenschap voor waaruit de EU ontstond.")),
    "st_patrick": ("clover", ("St. Patrick's Day", "Saint Patrick's Day", "Saint-Patrick", "Saint Patrick's Day"), (
        "Irlands Nationalfeiertag zu Ehren seines Schutzpatrons – weltweit ein Tag in Grün.",
        "Ireland's national day honours its patron saint and is celebrated in green around the world.",
        "La fête nationale irlandaise honore son saint patron et se célèbre en vert partout dans le monde.",
        "De nationale feestdag van Ierland ter ere van de beschermheilige, wereldwijd in het groen gevierd.")),
    "st_brigid": ("flower", ("St.-Brigid-Tag", "Saint Brigid's Day", "Sainte-Brigitte", "Sint-Brigidadag"), (
        "Irland begrüßt den Frühling und ehrt die heilige Brigid. Seit 2023 ist der Tag frei.",
        "Ireland welcomes spring and honours Saint Brigid. It has been a public holiday since 2023.",
        "L'Irlande accueille le printemps et honore sainte Brigitte. Férié depuis 2023.",
        "Ierland verwelkomt de lente en eert de heilige Brigida. Sinds 2023 een vrije dag.")),
    "st_andrew": ("flag", ("St.-Andrews-Tag", "Saint Andrew's Day", "Saint-André", "Sint-Andreasdag"), (
        "Schottland feiert seinen Schutzpatron, dessen Kreuz die Landesflagge ziert.",
        "Scotland celebrates its patron saint, whose cross is on the national flag.",
        "L'Écosse fête son saint patron, dont la croix orne le drapeau.",
        "Schotland viert zijn beschermheilige, wiens kruis op de vlag staat.")),
    "bank_holiday": ("sun", ("Bank Holiday", "Bank Holiday", "Bank Holiday", "Bank Holiday"), (
        "Ein gesetzlich freier Montag, der ein langes Wochenende schenkt.",
        "A public holiday on a Monday that makes for a long weekend.",
        "Un lundi férié qui offre un long week-end.",
        "Een vrije maandag die voor een lang weekend zorgt.")),
    "mlk": ("dove", ("Martin-Luther-King-Tag", "Martin Luther King Jr. Day", "Jour de Martin Luther King", "Martin Luther King-dag"), (
        "Ehrt den Bürgerrechtler, der gewaltlos für die Gleichberechtigung kämpfte.",
        "Honours the civil rights leader who fought for equality without violence.",
        "Honore le militant des droits civiques qui lutta pour l'égalité sans violence.",
        "Eert de burgerrechtenleider die zonder geweld voor gelijkheid streed.")),
    "presidents": ("flag", ("Presidents' Day", "Presidents' Day", "Presidents' Day", "Presidents' Day"), (
        "Ursprünglich zum Geburtstag von George Washington, heute oft für alle Präsidenten der USA.",
        "Originally for George Washington's birthday, now often seen as a day for all US presidents.",
        "À l'origine l'anniversaire de George Washington, aujourd'hui souvent celui de tous les présidents.",
        "Oorspronkelijk voor de verjaardag van George Washington, nu vaak voor alle presidenten.")),
    "memorial_us": ("poppy", ("Memorial Day", "Memorial Day", "Memorial Day", "Memorial Day"), (
        "Die USA gedenken der im Militärdienst Gefallenen. Zugleich beginnt gefühlt der Sommer.",
        "The US remembers those who died in military service. It also marks the unofficial start of summer.",
        "Les États-Unis rendent hommage aux soldats morts au combat. C'est aussi le début officieux de l'été.",
        "De VS herdenken de gevallen militairen. Voor velen begint dan ook de zomer.")),
    "juneteenth": ("dove", ("Juneteenth", "Juneteenth", "Juneteenth", "Juneteenth"), (
        "Am 19. Juni 1865 erfuhren die letzten Versklavten in Texas von ihrer Freiheit.",
        "On 19 June 1865 the last enslaved people in Texas were told they were free.",
        "Le 19 juin 1865, les derniers esclaves du Texas apprennent leur liberté.",
        "Op 19 juni 1865 hoorden de laatste slaafgemaakten in Texas dat ze vrij waren.")),
    "independence_us": ("fireworks", ("Unabhängigkeitstag der USA", "Independence Day", "Fête de l'Indépendance américaine", "Amerikaanse onafhankelijkheidsdag"), (
        "Am 4. Juli 1776 erklärten sich 13 Kolonien für unabhängig von Großbritannien.",
        "On 4 July 1776 thirteen colonies declared independence from Britain.",
        "Le 4 juillet 1776, treize colonies se déclarent indépendantes de la Grande-Bretagne.",
        "Op 4 juli 1776 verklaarden dertien koloniën zich onafhankelijk van Groot-Brittannië.")),
    "veterans": ("flag", ("Veterans Day", "Veterans Day", "Veterans Day", "Veterans Day"), (
        "Die USA danken allen, die in den Streitkräften gedient haben.",
        "The US thanks everyone who has served in the armed forces.",
        "Les États-Unis remercient tous ceux qui ont servi dans les forces armées.",
        "De VS bedanken iedereen die in het leger heeft gediend.")),
    "thanksgiving_us": ("pumpkin", ("Thanksgiving", "Thanksgiving", "Thanksgiving", "Thanksgiving"), (
        "Erntedankfest der USA am vierten Donnerstag im November, mit Truthahn und der ganzen Familie.",
        "Harvest and gratitude on the fourth Thursday of November, with turkey and family.",
        "Fête de la gratitude le quatrième jeudi de novembre, autour d'une dinde en famille.",
        "Dankdag op de vierde donderdag van november, met kalkoen en familie.")),
    "thanksgiving_ca": ("pumpkin", ("Thanksgiving", "Thanksgiving", "Action de grâce", "Thanksgiving"), (
        "Kanadas Erntedankfest am zweiten Montag im Oktober.",
        "Canada gives thanks for the harvest on the second Monday of October.",
        "Le Canada rend grâce pour les récoltes le deuxième lundi d'octobre.",
        "Canada dankt voor de oogst op de tweede maandag van oktober.")),
    "canada_day": ("flag", ("Canada Day", "Canada Day", "Fête du Canada", "Canada Day"), (
        "Am 1. Juli 1867 schlossen sich britische Kolonien zum Bundesstaat Kanada zusammen.",
        "On 1 July 1867 British colonies united to form the Dominion of Canada.",
        "Le 1er juillet 1867, des colonies britanniques s'unissent pour former le Canada.",
        "Op 1 juli 1867 verenigden Britse koloniën zich tot Canada.")),
    "victoria_day": ("flag", ("Victoria Day", "Victoria Day", "Fête de la Reine", "Victoria Day"), (
        "Kanada feiert Königin Victorias Geburtstag und den Beginn der warmen Jahreszeit.",
        "Canada marks Queen Victoria's birthday and the start of the warm season.",
        "Le Canada célèbre l'anniversaire de la reine Victoria et l'arrivée des beaux jours.",
        "Canada viert de verjaardag van koningin Victoria en het begin van het warme seizoen.")),
    "remembrance": ("poppy", ("Remembrance Day", "Remembrance Day", "Jour du Souvenir", "Remembrance Day"), (
        "Gedenken an die Kriegstoten, mit rotem Mohn als Zeichen.",
        "Remembering those who died in war, with the red poppy as a symbol.",
        "Hommage aux morts de la guerre, avec le coquelicot rouge pour symbole.",
        "Herdenking van de oorlogsdoden, met de rode klaproos als symbool.")),
    "truth_ca": ("dove", ("Tag für Wahrheit und Versöhnung", "National Day for Truth and Reconciliation", "Journée nationale de la vérité et de la réconciliation", "Dag voor waarheid en verzoening"), (
        "Kanada erinnert an die indigenen Kinder, die in Internatsschulen Unrecht erlitten.",
        "Canada remembers the Indigenous children who suffered in residential schools.",
        "Le Canada rend hommage aux enfants autochtones des pensionnats.",
        "Canada herdenkt de inheemse kinderen die in internaten onrecht werd aangedaan.")),
    "family_day": ("home", ("Familientag", "Family Day", "Fête de la famille", "Familiedag"), (
        "Ein freier Montag im Februar für gemeinsame Zeit.",
        "A Monday off in February for time together.",
        "Un lundi férié en février pour se retrouver.",
        "Een vrije maandag in februari om samen te zijn.")),
    "australia_day": ("flag", ("Australia Day", "Australia Day", "Australia Day", "Australia Day"), (
        "Erinnert an die Landung der ersten britischen Flotte 1788. Für viele Indigene ist es ein Tag der Trauer.",
        "Marks the landing of the First Fleet in 1788. For many First Nations people it is a day of mourning.",
        "Marque l'arrivée de la première flotte britannique en 1788, jour de deuil pour beaucoup d'Autochtones.",
        "Herinnert aan de komst van de eerste Britse vloot in 1788, voor veel inheemsen een dag van rouw.")),
    "anzac": ("poppy", ("Anzac Day", "Anzac Day", "Anzac Day", "Anzac Day"), (
        "Australien und Neuseeland gedenken der Soldaten, die 1915 bei Gallipoli landeten, und aller Gefallenen.",
        "Australia and New Zealand remember those who landed at Gallipoli in 1915, and all who have fallen.",
        "L'Australie et la Nouvelle-Zélande honorent les soldats débarqués à Gallipoli en 1915 et tous les morts.",
        "Australië en Nieuw-Zeeland herdenken de soldaten die in 1915 bij Gallipoli landden, en alle gevallenen.")),
    "kings_birthday": ("crown", ("Geburtstag des Königs", "King's Birthday", "Anniversaire du roi", "Verjaardag van de koning"), (
        "Der offizielle Geburtstag des Monarchen – der echte liegt an einem anderen Tag.",
        "The monarch's official birthday, which is not the actual date.",
        "L'anniversaire officiel du monarque, différent de la vraie date.",
        "De officiële verjaardag van de vorst, niet de echte datum.")),
    "waitangi": ("flag", ("Waitangi Day", "Waitangi Day", "Waitangi Day", "Waitangi Day"), (
        "1840 unterzeichneten Māori und die britische Krone den Vertrag von Waitangi.",
        "In 1840 Māori chiefs and the British Crown signed the Treaty of Waitangi.",
        "En 1840, des chefs maoris et la Couronne britannique signent le traité de Waitangi.",
        "In 1840 tekenden Maori-leiders en de Britse Kroon het Verdrag van Waitangi.")),
    "matariki": ("star", ("Matariki", "Matariki", "Matariki", "Matariki"), (
        "Das Neujahr der Māori: Das Sternbild der Plejaden steigt wieder am Winterhimmel auf.",
        "The Māori New Year, when the Pleiades star cluster rises again in the winter sky.",
        "Le Nouvel An maori, lorsque les Pléiades réapparaissent dans le ciel d'hiver.",
        "Het nieuwjaar van de Maori, als de Pleiaden weer aan de winterhemel verschijnen.")),
    # ── besondere Tage ohne frei ──
    "candlemas_fr": ("candle", ("Lichtmess", "Candlemas", "Chandeleur", "Maria-Lichtmis"), (
        "40 Tage nach Weihnachten. In Frankreich und Belgien gibt es Crêpes.",
        "Forty days after Christmas. In France and Belgium people make crêpes.",
        "Quarante jours après Noël, on fait sauter les crêpes.",
        "Veertig dagen na Kerstmis. In Frankrijk en België eet men pannenkoeken.")),
    "groundhog": ("sun", ("Murmeltiertag", "Groundhog Day", "Jour de la marmotte", "Groundhog Day"), (
        "Sieht das Murmeltier seinen Schatten, dauert der Winter nach altem Brauch noch sechs Wochen.",
        "If the groundhog sees its shadow, folklore says six more weeks of winter are coming.",
        "Si la marmotte voit son ombre, l'hiver durera encore six semaines, dit la tradition.",
        "Ziet de marmot zijn schaduw, dan duurt de winter volgens het volksgeloof nog zes weken.")),
    "valentine": ("heart", ("Valentinstag", "Valentine's Day", "Saint-Valentin", "Valentijnsdag"), (
        "Der Tag der Verliebten, benannt nach dem heiligen Valentin.",
        "A day for people in love, named after Saint Valentine.",
        "La fête des amoureux, qui porte le nom de saint Valentin.",
        "De dag van de liefde, genoemd naar de heilige Valentijn.")),
    "carnival_thursday": ("mask", ("Weiberfastnacht", "Carnival Thursday", "Jeudi gras", "Vette donderdag"), (
        "Der Straßenkarneval beginnt. Im Rheinland verlieren Krawatten an diesem Tag ihre Spitze.",
        "Street carnival begins. In the Rhineland, ties get cut short today.",
        "Le carnaval de rue commence. En Rhénanie, on coupe les cravates.",
        "Het straatcarnaval begint. In het Rijnland worden stropdassen afgeknipt.")),
    "carnival_monday": ("mask", ("Rosenmontag", "Carnival Monday", "Lundi gras", "Carnavalsmaandag"), (
        "Der Höhepunkt des Karnevals mit großen Umzügen und Kamelle.",
        "The peak of carnival, with big parades and sweets thrown to the crowd.",
        "Le sommet du carnaval, avec de grands défilés.",
        "Het hoogtepunt van carnaval, met grote optochten.")),
    "shrove_tuesday": ("mask", ("Faschingsdienstag", "Shrove Tuesday", "Mardi gras", "Vette dinsdag"), (
        "Der letzte Tag vor der Fastenzeit.",
        "The last day before Lent – Pancake Day in Britain and Ireland.",
        "Le dernier jour avant le carême : on se déguise et on mange des beignets.",
        "De laatste dag voor de vastentijd.")),
    "ash_wednesday": ("candle", ("Aschermittwoch", "Ash Wednesday", "Mercredi des Cendres", "Aswoensdag"), (
        "Mit dem Aschekreuz beginnt die 40-tägige Fastenzeit bis Ostern.",
        "The cross of ashes opens the forty days of Lent before Easter.",
        "La croix de cendres ouvre les quarante jours de carême avant Pâques.",
        "Met het askruisje begint de vastentijd van veertig dagen tot Pasen.")),
    "april_fools": ("mask", ("Erster April", "April Fools' Day", "Poisson d'avril", "1 april"), (
        "Vorsicht, heute wird geflunkert – und das nimmt keiner übel.",
        "Careful, today people are allowed to fool you.",
        "Méfiance : aujourd'hui, les farces sont permises.",
        "Pas op, vandaag mag iedereen je voor de gek houden.")),
    "mothers_day": ("bouquet", ("Muttertag", "Mother's Day", "Fête des Mères", "Moederdag"), (
        "Ein Dankeschön an alle Mütter.",
        "A thank-you to all mothers.",
        "Un grand merci à toutes les mamans.",
        "Een dankjewel aan alle moeders.")),
    "fathers_day": ("wagon", ("Vatertag", "Father's Day", "Fête des Pères", "Vaderdag"), (
        "Ein Dankeschön an alle Väter.",
        "A thank-you to all fathers.",
        "Un grand merci à tous les papas.",
        "Een dankjewel aan alle vaders.")),
    "music_day": ("music", ("Fête de la Musique", "World Music Day", "Fête de la musique", "Fête de la Musique"), (
        "Zum Sommeranfang spielen überall Musiker auf der Straße – die Idee stammt von 1982 aus Frankreich.",
        "Musicians play in the streets at the start of summer – an idea from France in 1982.",
        "Depuis 1982, musiciens amateurs et professionnels jouent dans la rue pour le début de l'été.",
        "Muzikanten spelen op straat aan het begin van de zomer – een Frans idee uit 1982.")),
    "budget_day_nl": ("flag", ("Prinsjesdag", "Prinsjesdag", "Prinsjesdag", "Prinsjesdag"), (
        "Der König verliest in Den Haag die Thronrede und eröffnet das Parlamentsjahr.",
        "The King reads the Speech from the Throne in The Hague, opening the parliamentary year.",
        "Le roi lit le discours du Trône à La Haye et ouvre l'année parlementaire.",
        "De koning leest in Den Haag de troonrede voor en opent het parlementaire jaar.")),
    "harvest_de": ("wheat", ("Erntedankfest", "Harvest Festival", "Fête des récoltes", "Oogstfeest"), (
        "Kirchen danken mit geschmückten Altären für die Ernte.",
        "Churches give thanks for the harvest with decorated altars.",
        "Les églises remercient pour les récoltes avec des autels décorés.",
        "Kerken danken met versierde altaren voor de oogst.")),
    "halloween": ("pumpkin", ("Halloween", "Halloween", "Halloween", "Halloween"), (
        "Kürbisse, Kostüme und Süßes oder Saures. Der Name kommt vom Abend vor Allerheiligen.",
        "Pumpkins, costumes and trick or treat. The name comes from All Hallows' Eve.",
        "Citrouilles, costumes et bonbons. Le nom vient de la veille de la Toussaint.",
        "Pompoenen, kostuums en snoep. De naam komt van de avond voor Allerheiligen.")),
    "bonfire_night": ("fireworks", ("Bonfire Night", "Bonfire Night", "Bonfire Night", "Bonfire Night"), (
        "Feuer und Feuerwerk erinnern an den vereitelten Anschlag auf das Parlament 1605.",
        "Bonfires and fireworks recall the failed Gunpowder Plot of 1605.",
        "Feux et feux d'artifice rappellent la Conspiration des poudres déjouée en 1605.",
        "Vuur en vuurwerk herinneren aan het mislukte buskruitverraad van 1605.")),
    "st_martin": ("lantern", ("Martinstag", "Saint Martin's Day", "Saint-Martin", "Sint-Maarten"), (
        "Kinder ziehen mit Laternen durch die Straßen und erinnern an den Mann, der seinen Mantel teilte.",
        "Children walk with lanterns, recalling the man who shared his cloak.",
        "Les enfants défilent avec des lanternes en souvenir de l'homme qui partagea son manteau.",
        "Kinderen lopen met lampionnen en herinneren aan de man die zijn mantel deelde.")),
    "sinterklaas": ("boot", ("Pakjesavond", "Saint Nicholas' Eve", "Veille de la Saint-Nicolas", "Pakjesavond"), (
        "Der Vorabend des Nikolaustags: Sinterklaas bringt Geschenke und Gedichte.",
        "Sinterklaas brings presents and poems on the eve of Saint Nicholas.",
        "La veille de la Saint-Nicolas, Sinterklaas apporte cadeaux et poèmes.",
        "Sinterklaas brengt cadeautjes en gedichten.")),
    "st_nicholas": ("boot", ("Nikolaus", "Saint Nicholas Day", "Saint-Nicolas", "Sint-Nicolaas"), (
        "Wer seine Stiefel geputzt hat, findet morgens etwas darin.",
        "Children who put out their boots find something in them in the morning.",
        "Les enfants sages trouvent des friandises dans leurs souliers.",
        "Kinderen vinden 's morgens iets lekkers in hun schoen.")),
    "advent1": ("wreath1", ("1. Advent", "First Sunday of Advent", "1er dimanche de l'Avent", "Eerste advent"), (
        "Die erste Kerze brennt, die Vorweihnachtszeit beginnt.",
        "The first candle is lit and the run-up to Christmas begins.",
        "On allume la première bougie, le temps de l'Avent commence.",
        "De eerste kaars brandt, de aanloop naar Kerstmis begint.")),
    "advent2": ("wreath2", ("2. Advent", "Second Sunday of Advent", "2e dimanche de l'Avent", "Tweede advent"), (
        "Zwei Kerzen brennen auf dem Kranz.", "Two candles burn on the wreath.", "Deux bougies brillent sur la couronne.", "Er branden twee kaarsen op de krans.")),
    "advent3": ("wreath3", ("3. Advent", "Third Sunday of Advent", "3e dimanche de l'Avent", "Derde advent"), (
        "Drei Kerzen brennen auf dem Kranz.", "Three candles burn on the wreath.", "Trois bougies brillent sur la couronne.", "Er branden drie kaarsen op de krans.")),
    "advent4": ("wreath4", ("4. Advent", "Fourth Sunday of Advent", "4e dimanche de l'Avent", "Vierde advent"), (
        "Alle vier Kerzen brennen – Weihnachten ist ganz nah.", "All four candles burn – Christmas is very close.",
        "Les quatre bougies brillent : Noël est tout proche.", "Alle vier de kaarsen branden – Kerstmis is heel dichtbij.")),
}

# Name aus „holidays“ (en_US, ohne „(observed)“) → Kürzel oben; „Name/Land“ geht vor
BY_NAME: dict[str, str] = {
    "New Year's Day": "new_year", "Berchtold's Day": "berchtold", "Saint Berchtold's Day": "berchtold", "Epiphany": "epiphany",
    "Good Friday": "good_friday", "Easter Saturday": "holy_saturday", "Easter Sunday": "easter", "Easter Monday": "easter_monday",
    "Labor Day": "labour_day", "Labor Day/US": "labour_day_autumn", "Labor Day/CA": "labour_day_autumn", "Labor Day/AU": "labour_day_autumn",
    "Labour Day": "labour_day_autumn", "Eight Hours Day": "labour_day_autumn", "Ascension Day": "ascension",
    "Pentecost": "whit_sunday", "Whit Sunday": "whit_sunday", "Pentecost Monday": "whit_monday", "Whit Monday": "whit_monday",
    "Corpus Christi": "corpus_christi", "Assumption Day": "assumption", "German Unity Day": "unity_de", "Reformation Day": "reformation",
    "All Saints' Day": "all_saints", "Repentance and Prayer Day": "repentance", "Immaculate Conception": "immaculate",
    "Christmas Eve": "christmas_eve", "Christmas Day": "christmas", "Second Day of Christmas": "boxing_day", "Boxing Day": "boxing_day",
    "Saint Stephen's Day": "boxing_day", "New Year's Eve": "new_years_eve", "Women's Day": "womens_day",
    "International Women's Day": "womens_day", "World Children's Day": "childrens_day_de", "Saint Joseph's Day": "st_joseph",
    "National Day/AT": "national_AT", "National Day/CH": "national_CH", "National Day/BE": "national_BE", "National Day/LU": "national_LU",
    "National Day/FR": "national_FR", "Victory Day/FR": "victory_1945", "Armistice Day": "armistice", "Abolition of Slavery": "abolition",
    "King's Day": "kings_day", "Liberation Day/NL": "liberation_nl", "Europe Day": "europe_day", "Saint Patrick's Day": "st_patrick",
    "Saint Brigid's Day": "st_brigid", "Saint Andrew's Day": "st_andrew", "Martin Luther King Jr. Day": "mlk",
    "Washington's Birthday": "presidents", "Presidents' Day": "presidents", "Presidents Day": "presidents", "President's Day": "presidents",
    "Memorial Day/US": "memorial_us", "Juneteenth National Independence Day": "juneteenth", "Independence Day/US": "independence_us",
    "Veterans Day": "veterans", "Thanksgiving Day/US": "thanksgiving_us", "Thanksgiving/US": "thanksgiving_us",
    "Thanksgiving Day/CA": "thanksgiving_ca", "Canada Day": "canada_day", "Victoria Day": "victoria_day", "Remembrance Day": "remembrance",
    "National Day for Truth and Reconciliation": "truth_ca", "Family Day": "family_day", "Australia Day": "australia_day",
    "ANZAC Day": "anzac", "Anzac Day": "anzac", "King's Birthday": "kings_birthday", "Waitangi Day": "waitangi", "Matariki": "matariki",
}
