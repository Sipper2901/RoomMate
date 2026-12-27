const T = {
  all: ["Hele huset", "Whole home"], lights_on: ["lys tændt", "lights on"], light_on: ["lys tændt", "light on"], open: ["åben", "open"], nopen: ["åbne", "open"],
  tonight: ["I aften", "Tonight"], edit: ["Rediger", "Edit"], done: ["Færdig", "Done"], save: ["Gem", "Save"], cancel: ["Annuller", "Cancel"], back: ["Tilbage", "Back"],
  heat: ["Varme", "Heat"], look: ["Udseende", "Look"], room_empty: ["Ingen enheder i rummet endnu.", "No devices in this room yet."],
  turn_off_all: ["Sluk alt lys", "Turn off all lights"], turn_off_room: ["Sluk", "Turn off"], turn_on_room: ["Tænd", "Turn on"],
  welcome: ["Lad os bygge dit hus", "Let's build your home"],
  welcome_txt: ["RoomMate kan lave et møbleret hus ud fra dine områder i Home Assistant. Bagefter trækker du rummene på plads.", "RoomMate can make a furnished home from your areas in Home Assistant. Then drag the rooms into place."],
  not_built: ["Huset er ikke tegnet endnu. En administrator kan gøre det.", "The home isn't drawn yet. An administrator can do it."],
  build: ["Byg fra mine områder", "Build from my areas"], scratch: ["Tegn selv", "Draw it myself"], pick_areas: ["Hvilke områder er rum i huset?", "Which areas are rooms in your home?"],
  no_floor: ["Uden etage", "No floor"], room: ["Rum", "Room"], door: ["Dør", "Door"], window: ["Vindue", "Window"], opening: ["Åbning", "Opening"], thing: ["Ting", "Thing"], floor: ["Etage", "Floor"], photo: ["Foto", "Photo"], more: ["Mere", "More"],
  name: ["Navn", "Name"], area: ["Område", "Area"], none: ["Ingen", "None"], width: ["Bredde", "Width"], depth: ["Dybde", "Depth"], outdoor: ["Udendørs", "Outdoor"], flooring: ["Gulv", "Flooring"],
  entity: ["Enhed", "Entity"], rotate: ["Drej", "Rotate"], del: ["Slet", "Delete"], copy: ["Kopier", "Copy"], undo: ["Fortryd", "Undo"], tap_wall: ["Tryk på en væg", "Tap a wall"], choose_thing: ["Vælg en ting", "Choose a thing"],
  photo_txt: ["Brug et billede af plantegningen som underlag. Det bliver i din Home Assistant.", "Use a picture of your floor plan as a guide. It stays in your Home Assistant."], photo_w: ["Billedets bredde i meter", "Picture width in metres"], photo_pick: ["Vælg billede", "Choose picture"], photo_del: ["Fjern billedet", "Remove picture"],
  export: ["Hent planen som fil", "Download the plan"], import: ["Indlæs en plan", "Load a plan"], rebuild: ["Byg forfra fra områder", "Rebuild from areas"], home_name: ["Husets navn", "Home name"], north: ["Nord er (grader fra op)", "North is (degrees from up)"],
  season: ["Pynt", "Decorations"], auto: ["Følger datoen", "Follows the date"], off: ["Ingen", "None"], christmas: ["Jul", "Christmas"], newyear: ["Nytår", "New Year"], halloween: ["Halloween", "Halloween"], easter: ["Påske", "Easter"], weather: ["Vejr", "Weather"], weather_ent: ["Vejr-enhed", "Weather entity"],
  saved: ["Gemt", "Saved"], save_fail: ["Kunne ikke gemme", "Couldn't save"], bad_file: ["Filen er ikke en RoomMate-plan", "That file isn't a RoomMate plan"], discard: ["Vil du kassere ændringerne?", "Discard your changes?"], replace: ["Det erstatter huset, du har nu. Fortsæt?", "This replaces your current home. Continue?"],
  discard_yes: ["Kassér", "Discard"], replace_yes: ["Erstat", "Replace"],
  on: ["Tændt", "On"], offs: ["Slukket", "Off"], closed: ["Lukket", "Closed"], opens: ["Åben", "Open"], unavailable: ["Ikke tilgængelig", "Unavailable"], playing: ["Afspiller", "Playing"], start: ["Start", "Start"], dock: ["Kør hjem", "Dock"], pause: ["Pause", "Pause"], failed: ["Det virkede ikke", "That didn't work"],
  stop: ["Stop", "Stop"], open_it: ["Åbn", "Open"], close_it: ["Luk", "Close"], docked: ["I ladestationen", "Docked"], cleaning: ["Gør rent", "Cleaning"], paused: ["Pause", "Paused"],
  wood: ["Træ", "Wood"], dark: ["Mørkt træ", "Dark wood"], tile: ["Fliser", "Tiles"], concrete: ["Beton", "Concrete"], carpet: ["Tæppe", "Carpet"], grass: ["Græs", "Grass"], paving: ["Belægning", "Paving"], deck: ["Træterrasse", "Decking"],
  hint: ["Træk rummene på plads. Træk i kanten for at ændre størrelse.", "Drag rooms into place. Drag an edge to resize."],
  del_floor: ["Slet etagen", "Delete floor"], webgl: ["Browseren kan ikke vise 3D (WebGL mangler).", "This browser can't show 3D (no WebGL)."],
};
const THINGS = {
  lamp: ["Loftslampe", "Ceiling lamp"], floorlamp: ["Gulvlampe", "Floor lamp"], tv: ["TV", "TV"], speaker: ["Højttaler", "Speaker"], vacuum: ["Robotstøvsuger", "Robot vacuum"], sensor: ["Sensor", "Sensor"], plug: ["Stikkontakt", "Smart plug"], radiator: ["Radiator", "Radiator"], printer3d: ["3D-printer", "3D printer"],
  sofa: ["Sofa", "Sofa"], armchair: ["Lænestol", "Armchair"], coffee: ["Sofabord", "Coffee table"], table: ["Spisebord", "Dining table"], roundtable: ["Rundt bord", "Round table"], chair: ["Stol", "Chair"], desk: ["Skrivebord", "Desk"], shelf: ["Reol", "Bookshelf"], dresser: ["Kommode", "Dresser"], wardrobe: ["Klædeskab", "Wardrobe"], bed: ["Dobbeltseng", "Double bed"], single: ["Enkeltseng", "Single bed"], rug: ["Gulvtæppe", "Rug"], plant: ["Plante", "Plant"], fireplace: ["Brændeovn", "Fireplace"], stairs: ["Trappe", "Stairs"],
  counter: ["Køkkenbord", "Kitchen counter"], island: ["Køkkenø", "Kitchen island"], fridge: ["Køleskab", "Fridge"], stove: ["Komfur", "Stove"], dishwasher: ["Opvaskemaskine", "Dishwasher"], washer: ["Vaskemaskine", "Washing machine"], toilet: ["Toilet", "Toilet"], sink: ["Håndvask", "Sink"], shower: ["Brus", "Shower"], bathtub: ["Badekar", "Bathtub"],
  lounger: ["Liggestol", "Lounger"], tree: ["Træ", "Tree"], hedge: ["Hæk", "Hedge"], bbq: ["Grill", "Barbecue"], car: ["Bil", "Car"], bike: ["Cykel", "Bike"],
};
export const i18n = (lang) => {
  const i = (lang || "en").startsWith("da") ? 0 : 1;
  const t = (k) => (T[k] || THINGS[k] || [k, k])[i];
  t.lang = i ? "en" : "da";
  return t;
};
export const ALL = { ...T, ...THINGS };
export const CATALOG = Object.keys(THINGS);
