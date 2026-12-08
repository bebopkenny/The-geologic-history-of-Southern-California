import anacapa from './assets/anacapa.jpg'
import carrizoPlain from './assets/carrizo-plain.jpg'
import catalinaBlueschist from './assets/catalina-blueschist.jpg'
import devilsPunchbowl from './assets/devils-punchbowl.jpg'
import gulfOfCalifornia from './assets/gulf-of-california.jpg'
import laBrea from './assets/la-brea.jpg'
import northridge from './assets/northridge.jpg'
import palosVerdes from './assets/palos-verdes.jpg'
import pinnacles from './assets/pinnacles.jpg'
import sanGabriel from './assets/san-gabriel-mountains.jpg'
import smilodon from './assets/smilodon.jpg'
import stonewallPeak from './assets/stonewall-peak.jpg'
import vasquezRocks from './assets/vasquez-rocks.jpg'
import wallaceCreek from './assets/wallace-creek.jpg'
import wilmingtonOil from './assets/wilmington-oil.jpg'

const commons = 'https://commons.wikimedia.org/wiki/File:'
const ccBySa = (v) => `https://creativecommons.org/licenses/by-sa/${v}/`
const ccBy = (v) => `https://creativecommons.org/licenses/by/${v}/`
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/'

// every photo on the site, with its credit; the Sources tab lists them all from here
export const images = {
  carrizoPlain: {
    src: carrizoPlain,
    width: 1280,
    height: 853,
    alt: 'Aerial view of a long, straight ridge and trench cutting across a dry grassy plain',
    caption: 'The San Andreas Fault slicing across the Carrizo Plain, one of the clearest views of the fault anywhere.',
    credit: 'Ikluft',
    creditUrl: commons + 'Kluft-photo-Carrizo-Plain-Nov-2007-Img_0327.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: ccBySa('4.0'),
  },
  sanGabriel: {
    src: sanGabriel,
    width: 1280,
    height: 960,
    alt: 'Aerial view of rugged mountains rising above a hazy, fog-covered valley',
    caption: 'The San Gabriel Mountains rising above the hazy San Gabriel Valley at the edge of the LA Basin.',
    credit: 'Ken Lund',
    creditUrl: commons + 'San_Gabriel_Mountains_and_Foggy_San_Gabriel_Valley,_California_(14331070040).jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: ccBySa('2.0'),
  },
  pinnacles: {
    src: pinnacles,
    width: 1120,
    height: 902,
    alt: 'Jagged reddish-brown rock spires on a ridge above green and red shrubs',
    caption: 'Volcanic spires at Pinnacles National Park. Their missing half, the Neenach Volcanics, sits 315 km to the southeast across the San Andreas Fault (Matthews, 1976).',
    credit: 'Brocken Inaglory',
    creditUrl: commons + 'Rock_formations_at_Pinnacles_National_Park_2.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: ccBySa('3.0'),
  },
  wallaceCreek: {
    src: wallaceCreek,
    width: 962,
    height: 656,
    alt: 'Aerial view of dry hills where a narrow stream channel makes a sharp sideways jog before continuing downhill',
    caption: 'Wallace Creek on the Carrizo Plain. The channel jogs sideways where it crosses the San Andreas Fault, a record of about 128 m of slip (Sieh & Jahns, 1984).',
    credit: 'Robert E. Wallace, USGS',
    creditUrl: commons + 'Wallace_Creek_offset_across_the_San_Andreas_Fault.png',
    license: 'Public domain',
  },
  stonewallPeak: {
    src: stonewallPeak,
    width: 1120,
    height: 840,
    alt: 'A dirt trail leading toward a rounded peak of pale grey granite above green chaparral',
    caption: 'Stonewall Peak in Cuyamaca Rancho State Park, granitic rock of the Peninsular Ranges batholith.',
    credit: 'Hexatekin',
    creditUrl: commons + 'Stonewall_Peak_in_Cuyamaca_Rancho_State_Park.jpg',
    license: 'CC0',
    licenseUrl: cc0,
  },
  catalinaBlueschist: {
    src: catalinaBlueschist,
    width: 1120,
    height: 828,
    alt: 'A dark blue-grey rock specimen with fine, streaky crystals',
    caption: 'Blueschist from Santa Catalina Island. Its blue-grey colour comes from glaucophane, a mineral that grows under high pressure at low temperature.',
    credit: 'James St. John',
    creditUrl: commons + 'Blueschist_(Santa_Catalina_Island,_offshore_California,_USA)_1.jpg',
    license: 'CC BY 2.0',
    licenseUrl: ccBy('2.0'),
  },
  vasquezRocks: {
    src: vasquezRocks,
    width: 1280,
    height: 959,
    alt: 'Large slabs of tan sandstone tilted steeply out of the ground under a cloudy sky',
    caption: 'Tilted beds of the Vasquez Formation at Vasquez Rocks, alluvial fan sediment that filled a rift basin in the late Oligocene and early Miocene (Hendrix & Ingersoll, 1987).',
    credit: 'Matthew Dillon',
    creditUrl: commons + 'Vasquez_Rocks_(48025334531).jpg',
    license: 'CC BY 2.0',
    licenseUrl: ccBy('2.0'),
  },
  anacapa: {
    src: anacapa,
    width: 1280,
    height: 861,
    alt: 'A dark rock arch and a separate rock stack rising out of a calm blue sea',
    caption: 'Arch Rock at Anacapa Island, one of the places where Kamerling and Luyendyk (1979) measured rotated magnetic directions in Miocene volcanic rock.',
    credit: 'Craig Baker',
    creditUrl: commons + 'Anacapa_Island,_Arch_Rock.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: ccBySa('4.0'),
  },
  gulfOfCalifornia: {
    src: gulfOfCalifornia,
    width: 1280,
    height: 853,
    alt: 'View from orbit of a long blue gulf between desert land on both sides, with the curve of the Earth at the top',
    caption: 'The Gulf of California and Baja California seen from the International Space Station in 2024. The gulf opened as Baja California moved away from mainland Mexico on the Pacific Plate.',
    credit: 'NASA Johnson Space Center',
    creditUrl: commons + 'The_Gulf_of_California_(iss071e014306).jpg',
    license: 'Public domain',
  },
  devilsPunchbowl: {
    src: devilsPunchbowl,
    width: 1120,
    height: 840,
    alt: 'Steeply tilted pale sandstone ridges in a canyon with dark mountains behind',
    caption: 'Tilted sandstone beds at Devil’s Punchbowl Natural Area, on the desert side of the San Gabriel Mountains.',
    credit: 'Matthew Dillon',
    creditUrl: commons + 'Devils_Punchbowl_Natural_Area,_California.jpg',
    license: 'CC BY 2.0',
    licenseUrl: ccBy('2.0'),
  },
  wilmingtonOil: {
    src: wilmingtonOil,
    kind: 'Map',
    width: 1280,
    height: 989,
    alt: 'Map of the Long Beach area with oil fields shaded, the largest labeled Wilmington Oil Field',
    caption: 'Oil fields of the southern Los Angeles Basin. Wilmington-Belmont is the fourth largest oil field in the United States (Gautier et al., 2012).',
    credit: 'Antandrus',
    creditUrl: commons + 'WilmingtonOilField.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: ccBySa('3.0'),
  },
  palosVerdes: {
    src: palosVerdes,
    width: 1280,
    height: 960,
    alt: 'Aerial view of a hilly peninsula jutting into a deep blue ocean, with a city spreading out behind it',
    caption: 'The Palos Verdes Peninsula from the air. Thirteen marine terraces step up its hillsides (Ward & Valensise, 1994).',
    credit: 'Bryanwake',
    creditUrl: commons + 'Palos_Verdes_(aerial_view).jpg',
    license: 'Public domain',
  },
  laBrea: {
    src: laBrea,
    width: 1280,
    height: 960,
    alt: 'A dark pond with an oily sheen, palm trees and buildings behind it',
    caption: 'A pond at La Brea Tar Pits in Hancock Park, where natural asphalt still seeps to the surface.',
    credit: 'Ken Lund',
    creditUrl: commons + 'La_Brea_Tar_Pits,_Los_Angeles,_California_(3125760578).jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: ccBySa('2.0'),
  },
  smilodon: {
    src: smilodon,
    width: 1120,
    height: 840,
    alt: 'A mounted skeleton of a saber-toothed cat with long upper canine teeth',
    caption: 'A Smilodon fatalis (saber-toothed cat) skeleton at the La Brea Tar Pits museum.',
    credit: 'TheUltimateGrass',
    creditUrl: commons + 'Smilodon_fatalis_skeleton.jpg',
    license: 'CC0',
    licenseUrl: cc0,
  },
  northridge: {
    src: northridge,
    width: 1280,
    height: 850,
    alt: 'A collapsed concrete freeway overpass with broken slabs hanging from its supports',
    caption: 'A collapsed freeway bridge after the magnitude 6.7 Northridge earthquake in 1994.',
    credit: 'Robert A. Eplett',
    creditUrl: commons + 'Interstate_bridge_collapse,_1994_Northridge_Earthquake.jpg',
    license: 'Public domain',
  },
}
