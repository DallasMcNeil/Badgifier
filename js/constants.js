
// Week day to text
const WEEK_DAYS_MAP = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
]

// Event code to full name
const EVENT_MAP = {
    "222": "2x2x2",
    "333": "3x3x3",
    "333fm": "3x3x3 Fewest Moves",
    "333ft": "3x3x3 With Feet",
    "333oh": "3x3x3 One-Handed",
    "333mbf": "3x3x3 Multi-Blind",
    "333bf": "3x3x3 Blindfolded",
    "444bf": "4x4x4 Blindfolded",
    "555bf": "5x5x5 Blindfolded",
    "444": "4x4x4",
    "555": "5x5x5",
    "666": "6x6x6",
    "777": "7x7x7",
    "sq1": "Square-1",
    "clock": "Clock",
    "minx": "Megaminx",
    "pyram": "Pyraminx",
    "skewb": "Skewb",
    "fto": "Face Turning Octahedron",
    "other": "Other",
}

const EVENT_COUNT = 18
const EVENT_ORDER = {
    "333": 0,
    "222": 1,
    "444": 2,
    "555": 3,
    "666": 4,
    "777": 5,
    "333bf": 6,
    "333fm": 7,
    "333oh": 8,
    "clock": 9,
    "fto": 10,
    "minx": 11,
    "pyram": 12,
    "skewb": 13,
    "sq1": 14,
    "444bf": 15,
    "555bf": 16,
    "333mbf": 17,
    "333ft": 18,
}

const EVENT_ORDER_NAME = [
    "333",
    "222",
    "444",
    "555",
    "666",
    "777",
    "333bf",
    "333fm",
    "333oh",
    "clock",
    "fto",
    "minx",
    "pyram",
    "skewb",
    "sq1",
    "444bf",
    "555bf",
    "333mbf",
    "333ft",
]

// Award place to text
const PLACE_MAP = [
    "First Place awarded to:",
    "Second Place awarded to:",
    "Third Place awarded to:",
]

// Format code to event result prefix text
const EVENT_FORMAT_MAP = {
    "a": "Average time of:",
    "m": "Mean time of:",
    "1": "Best time of:",
    "2": "Best time of:",
    "3": "Best time of:",
    "5": "Best time of:",
}

const EVENT_CHARACTERS = {
    "333": "\u{EA0A}",
    "222": "\u{EA09}",
    "444": "\u{EA11}",
    "555": "\u{EA13}",
    "666": "\u{EA15}",
    "777": "\u{EA16}",
    "333bf": "\u{EA0B}",
    "333fm": "\u{EA0C}",
    "333oh": "\u{EA10}",
    "clock": "\u{EA17}",
    "fto": "\u{EA28}", 
    "minx": "\u{EA19}",
    "pyram": "\u{EA1B}",
    "skewb": "\u{EA1C}",
    "sq1": "\u{EA1D}",
    "444bf": "\u{EA12}",
    "555bf": "\u{EA14}",
    "333mbf": "\u{EA0E}",
    "333ft": "\u{EA0D}",
}

// Special case text for certain events
const MULTIBLIND_FORMAT_TEXT = "Best result:"
const FEWEST_MOVES_FORMAT_TEXT = "Moves:"

const LOCALIZED_NAMES = {
    AG: "Antigua and Barbuda",
    BA: "Bosnia and Herzegovina",
    CD: "Democratic Republic of the Congo",
    CG: "Congo",
    CI: "Côte d'Ivoire",
    CV: "Cabo Verde",
    FM: "Federated States of Micronesia",
    GW: "Guinea Bissau",
    HK: "Hong Kong, China",
    KN: "Saint Kitts and Nevis",
    KP: "Democratic People's Republic of Korea",
    KR: "Republic of Korea",
    LC: "Saint Lucia",
    MK: "North Macedonia",
    MM: "Myanmar",
    MO: "Macau, China",
    PS: "Palestine",
    ST: "São Tomé and Príncipe",
    SZ: "Eswatini",
    TT: "Trinidad and Tobago",
    TW: "Chinese Taipei",
    VC: "Saint Vincent and the Grenadines",
    XF: "Multiple Countries (Africa)",
    XM: "Multiple Countries (Americas)",
    XA: "Multiple Countries (Asia)",
    XE: "Multiple Countries (Europe)",
    XN: "Multiple Countries (North America)",
    XO: "Multiple Countries (Oceania)",
    XS: "Multiple Countries (South America)",
    XW: "Multiple Countries (World)",
}

const LOCALIZED_FLAGS = {
    TW: "./assets/ChineseTaipeiSquared.png",
}

const NO_FLAG_BORDERS = {
    NP: false,
    TW: false,
}

function getCountryFlag(code) {
    if (LOCALIZED_FLAGS[code.toUpperCase()] == undefined) {
        return `https://flagcdn.com/h240/${code}.png`
    }
    return LOCALIZED_FLAGS[code.toUpperCase()]
}

let regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
function getCountryName(code) {
    if (LOCALIZED_NAMES[code] == undefined) {
        return regionNames.of(code.toUpperCase())
    }
    return LOCALIZED_NAMES[code.toUpperCase()]
}