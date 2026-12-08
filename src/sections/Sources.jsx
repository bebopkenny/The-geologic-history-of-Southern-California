import { images } from '../images.js'

const doi = (d) => `https://doi.org/${d}`

// APA style; journal articles get journal/volume/issue/pages, everything else a plain `where`
const refs = [
  {
    who: 'Atwater, T.',
    year: 1970,
    title: 'Implications of plate tectonics for the Cenozoic tectonic evolution of western North America',
    journal: 'Geological Society of America Bulletin',
    vol: 81, issue: 12, pages: '3513–3536',
    url: doi('10.1130/0016-7606(1970)81[3513:IOPTFT]2.0.CO;2'),
  },
  {
    who: 'Blythe, A. E., Burbank, D. W., Farley, K. A., & Fielding, E. J.',
    year: 2000,
    title: 'Structural and topographic evolution of the central Transverse Ranges, California, from apatite fission-track, (U–Th)/He and digital elevation model analyses',
    journal: 'Basin Research',
    vol: 12, issue: 2, pages: '97–114',
    url: doi('10.1046/j.1365-2117.2000.00116.x'),
  },
  {
    who: 'Field, E. H., & 2014 Working Group on California Earthquake Probabilities',
    year: 2015,
    title: 'UCERF3: A new earthquake forecast for California’s complex fault system',
    where: 'U.S. Geological Survey Fact Sheet 2015–3009',
    url: doi('10.3133/fs20153009'),
  },
  {
    who: 'Fuis, G. S., Ryberg, T., Godfrey, N. J., Okaya, D. A., & Murphy, J. M.',
    year: 2001,
    title: 'Crustal structure and tectonics from the Los Angeles basin to the Mojave Desert, southern California',
    journal: 'Geology',
    vol: 29, issue: 1, pages: '15–18',
    url: doi('10.1130/0091-7613(2001)029<0015:CSATFT>2.0.CO;2'),
  },
  {
    who: 'Gautier, D. L., Tennyson, M. E., Cook, T. A., Charpentier, R. R., & Klett, T. R.',
    year: '2012, revised 2013',
    title: 'Remaining recoverable petroleum in ten giant oil fields of the Los Angeles Basin, southern California',
    where: 'U.S. Geological Survey Fact Sheet 2012–3120',
    url: 'https://pubs.usgs.gov/fs/2012/3120/',
  },
  {
    who: 'Grove, M., & Bebout, G. E.',
    year: 1995,
    title: 'Cretaceous tectonic evolution of coastal southern California: Insights from the Catalina Schist',
    journal: 'Tectonics',
    vol: 14, issue: 6, pages: '1290–1308',
    url: doi('10.1029/95TC01931'),
  },
  {
    who: 'Hendrix, E. D., & Ingersoll, R. V.',
    year: 1987,
    title: 'Tectonics and alluvial sedimentation of the upper Oligocene/lower Miocene Vasquez Formation, Soledad basin, southern California',
    journal: 'Geological Society of America Bulletin',
    vol: 98, issue: 6, pages: '647–663',
    url: doi('10.1130/0016-7606(1987)98<647:TAASOT>2.0.CO;2'),
  },
  {
    who: 'Ingersoll, R. V., & Rumelhart, P. E.',
    year: 1999,
    title: 'Three-stage evolution of the Los Angeles basin, southern California',
    journal: 'Geology',
    vol: 27, issue: 7, pages: '593–596',
    url: doi('10.1130/0091-7613(1999)027<0593:TSEOTL>2.3.CO;2'),
  },
  {
    who: 'Jacobson, C. E., Barth, A. P., & Grove, M.',
    year: 2000,
    title: 'Late Cretaceous protolith age and provenance of the Pelona and Orocopia Schists, southern California: Implications for evolution of the Cordilleran margin',
    journal: 'Geology',
    vol: 28, issue: 3, pages: '219–222',
    url: doi('10.1130/0091-7613(2000)28<219:LCPAAP>2.0.CO;2'),
  },
  {
    who: 'Kamerling, M. J., & Luyendyk, B. P.',
    year: 1979,
    title: 'Tectonic rotations of the Santa Monica Mountains region, western Transverse Ranges, California, suggested by paleomagnetic vectors',
    journal: 'Geological Society of America Bulletin',
    vol: 90, issue: 4, pages: '331–337',
    url: doi('10.1130/0016-7606(1979)90<331:TROTSM>2.0.CO;2'),
  },
  {
    who: 'Langmuir, C. H., & Broecker, W.',
    year: 2012,
    title: 'How to build a habitable planet: The story of Earth from the Big Bang to humankind (Rev. ed.)',
    where: 'Princeton University Press',
  },
  {
    who: 'Luyendyk, B. P.',
    year: 1991,
    title: 'A model for Neogene crustal rotations, transtension, and transpression in southern California',
    journal: 'Geological Society of America Bulletin',
    vol: 103, issue: 11, pages: '1528–1536',
    url: doi('10.1130/0016-7606(1991)103<1528:AMFNCR>2.3.CO;2'),
  },
  {
    who: 'Matthews, V.',
    year: 1976,
    title: 'Correlation of Pinnacles and Neenach volcanic formations and their bearing on San Andreas fault problem',
    journal: 'AAPG Bulletin',
    vol: 60, issue: 12, pages: '2128–2141',
    url: doi('10.1306/C1EA3A82-16C9-11D7-8645000102C1865D'),
  },
  {
    who: 'Natural History Museums of Los Angeles County',
    year: 'n.d.',
    title: 'La Brea Tar Pits history',
    where: 'La Brea Tar Pits and Museum',
    url: 'https://tarpits.org/la-brea-tar-pits-history',
  },
  {
    who: 'Nicholson, C., Sorlien, C. C., Atwater, T., Crowell, J. C., & Luyendyk, B. P.',
    year: 1994,
    title: 'Microplate capture, rotation of the western Transverse Ranges, and initiation of the San Andreas transform as a low-angle fault system',
    journal: 'Geology',
    vol: 22, issue: 6, pages: '491–495',
    url: doi('10.1130/0091-7613(1994)022<0491:MCROTW>2.3.CO;2'),
  },
  {
    who: 'O’Keefe, F. R., Dunn, R. E., Weitzel, E. M., Waters, M. R., Martinez, L. N., Binder, W. J., Southon, J. R., Cohen, J. E., Meachen, J. A., DeSantis, L. R. G., Kirby, M. E., Ghezzo, E., Coltrain, J. B., Fuller, B. T., Farrell, A. B., Takeuchi, G. T., MacDonald, G., Davis, E. B., & Lindsey, E. L.',
    year: 2023,
    title: 'Pre–Younger Dryas megafaunal extirpation at Rancho La Brea linked to fire-driven state shift',
    journal: 'Science',
    vol: 381, issue: 6659, pages: 'eabo3594',
    url: doi('10.1126/science.abo3594'),
  },
  {
    who: 'Oskin, M., Stock, J., & Martín-Barajas, A.',
    year: 2001,
    title: 'Rapid localization of Pacific–North America plate motion in the Gulf of California',
    journal: 'Geology',
    vol: 29, issue: 5, pages: '459–462',
    url: doi('10.1130/0091-7613(2001)029<0459:RLOPNA>2.0.CO;2'),
  },
  {
    who: 'Philibosian, B., Fumal, T., & Weldon, R.',
    year: 2011,
    title: 'San Andreas fault earthquake chronology and Lake Cahuilla history at Coachella, California',
    journal: 'Bulletin of the Seismological Society of America',
    vol: 101, issue: 1, pages: '13–38',
    url: doi('10.1785/0120100050'),
  },
  {
    who: 'Platt, J. P.',
    year: 1975,
    title: 'Metamorphic and deformational processes in the Franciscan Complex, California: Some insights from the Catalina Schist terrane',
    journal: 'Geological Society of America Bulletin',
    vol: 86, issue: 10, pages: '1337–1347',
    url: doi('10.1130/0016-7606(1975)86<1337:MADPIT>2.0.CO;2'),
  },
  {
    who: 'Reeder-Myers, L., Erlandson, J. M., Muhs, D. R., & Rick, T. C.',
    year: 2015,
    title: 'Sea level, paleogeography, and archeology on California’s Northern Channel Islands',
    journal: 'Quaternary Research',
    vol: 83, issue: 2, pages: '263–272',
    url: doi('10.1016/j.yqres.2015.01.002'),
  },
  {
    who: 'Sieh, K. E.',
    year: 1978,
    title: 'Prehistoric large earthquakes produced by slip on the San Andreas fault at Pallett Creek, California',
    journal: 'Journal of Geophysical Research',
    vol: 83, issue: 'B8', pages: '3907–3939',
    url: doi('10.1029/JB083iB08p03907'),
  },
  {
    who: 'Sieh, K. E., & Jahns, R. H.',
    year: 1984,
    title: 'Holocene activity of the San Andreas fault at Wallace Creek, California',
    journal: 'Geological Society of America Bulletin',
    vol: 95, issue: 8, pages: '883–896',
    url: doi('10.1130/0016-7606(1984)95<883:HAOTSA>2.0.CO;2'),
  },
  {
    who: 'Silver, L. T., & Chappell, B. W.',
    year: 1988,
    title: 'The Peninsular Ranges Batholith: An insight into the evolution of the Cordilleran batholiths of southwestern North America',
    journal: 'Transactions of the Royal Society of Edinburgh: Earth Sciences',
    vol: 79, issue: '2–3', pages: '105–121',
    url: doi('10.1017/S0263593300014152'),
  },
  {
    who: 'U.S. Geological Survey',
    year: 'n.d.',
    title: 'Earthquake event pages for the 1857 Fort Tejon, 1971 San Fernando, 1994 Northridge and 2019 Ridgecrest earthquakes',
    where: 'USGS Earthquake Hazards Program',
    url: 'https://earthquake.usgs.gov/earthquakes/eventpage/ushis92',
  },
  {
    who: 'Ward, S. N., & Valensise, G.',
    year: 1994,
    title: 'The Palos Verdes terraces, California: Bathtub rings from a buried reverse fault',
    journal: 'Journal of Geophysical Research: Solid Earth',
    vol: 99, issue: 'B3', pages: '4485–4494',
    url: doi('10.1029/93JB03362'),
  },
]

const reading = [
  ['Atwater (1970)', 'how sea-floor magnetic stripes date the start of the San Andreas system'],
  ['Nicholson et al. (1994)', 'microplate capture and the rotation of the western Transverse Ranges'],
  ['Ingersoll & Rumelhart (1999)', 'the three stages of the Los Angeles Basin'],
  ['Sieh & Jahns (1984)', 'the slip rate measured at Wallace Creek'],
  ['Ward & Valensise (1994)', 'what the Palos Verdes terraces say about a buried fault'],
  ['O’Keefe et al. (2023)', 'why the large mammals at Rancho La Brea disappeared'],
  ['Philibosian et al. (2011)', 'the earthquake history of the southern San Andreas and Lake Cahuilla'],
]

function Ref({ r }) {
  return (
    <li>
      {r.who} ({r.year}). {r.journal ? `${r.title}. ` : <i>{r.title}. </i>}
      {r.journal ? (
        <>
          <i>
            {r.journal}, {r.vol}
          </i>
          ({r.issue}), {r.pages}.{' '}
        </>
      ) : (
        `${r.where}. `
      )}
      {r.url && <a href={r.url}>{r.url}</a>}
    </li>
  )
}

export default function Sources() {
  return (
    <>
      <p className="lede">
        Every fact on this site is cited in the text by author and year and listed here. Every photo and map not made
        for this site is credited under it and again in the image list below.
      </p>

      <h3>References</h3>
      <ul className="refs">
        {refs.map((r) => (
          <Ref key={r.who + r.year} r={r} />
        ))}
      </ul>

      <h3>Further reading</h3>
      <p>Peer-reviewed papers from the list above that cover the main idea of each tab:</p>
      <ul>
        {reading.map(([who, what]) => (
          <li key={who}>
            {who}: {what}
          </li>
        ))}
      </ul>

      <h3>Images</h3>
      <ul className="refs">
        {Object.values(images).map((img) => (
          <li key={img.creditUrl}>
            {img.caption.split('. ')[0].replace(/\.$/, '')}. {img.kind || 'Photo'} by {img.credit},{' '}
            {img.license}. <a href={img.creditUrl}>Wikimedia Commons file page</a>
          </li>
        ))}
      </ul>
      <p>
        The era timeline on the Home tab and interactive figures 1 and 2 were drawn for this site from the cited data.
      </p>
    </>
  )
}
