// Bildauswahl der Momente: die Zeichnungen nach Themen, in dieser Reihenfolge
export const MOTIF_GROUPS: [string, string[]][] = [
  ["Müll und Wertstoffe", "bin bins binsack binbio binpaper binpack binrest bintruck glass paper bulky garden wastetree hazard ewaste clothes recycle"],
  ["Feste und Feiertage", "cake star heart gift balloons cheers fireworks kings mask easter maypole wagon bouquet dove candle poppy flag berlin beer harvest pumpkin lantern boot advent1 advent2 advent3 advent4 tree crescent menorah clover rings pram cone graduation trophy clockshift"],
  ["Haus", "bell door window window_rain lock garage gate shutter awning light heating power solar battery home keys shield motion mail parcel message phone wifi gear printer timer check"],
  ["Haushalt", "washer dryer dishwasher clothesline ironing cleaning robot bed filter tank fridge oven cooking food kettle coffee toaster grill bath shower sauna fireplace shopping tv music gaming"],
  ["Garten und Tiere", "plant mowing sprinkler pool shovel pet dog birds hen aquarium"],
  ["Unterwegs", "car bus train plane suitcase traffic fuel tyre bike"],
  ["Termine und Freizeit", "calendar tooth doctor pill scissors tools papers school book teddy football sport ticket"],
  ["Wetter und Warnungen", "warning smoke leak flood sos storm thunder rain snow fog sun sunrise moon fullmoon rainbow thermo air dandelion"],
].map(([name, ids]) => [name, ids.split(" ")]);
