import Figure from '../Figure.jsx'
import { images } from '../images.js'

const eras = [
  {
    id: 'before',
    when: '200 to 30 million years ago',
    what: 'Before the San Andreas',
    gist: 'An ocean plate sinks under California and builds granite and schist.',
  },
  {
    id: 'transform',
    when: '30 to 5 million years ago',
    what: 'Birth of the Transform Boundary',
    gist: 'The Pacific Plate arrives. The crust stretches, splits and turns.',
  },
  {
    id: 'ranges',
    when: '18 million years ago to today',
    what: 'Building the Ranges and the LA Basin',
    gist: 'A deep marine basin fills with oil-bearing mud, then gets squeezed.',
  },
  {
    id: 'ice-age',
    when: '2.6 million years ago to today',
    what: 'Ice Age to Today',
    gist: 'Terraces, tar pits, lost islands and the earthquakes still coming.',
  },
]

export default function Home({ open }) {
  return (
    <>
      <p className="lede">
        Southern California sits on the boundary between two tectonic plates. For most of the last 200 million years
        that boundary was a subduction zone, where the oceanic Farallon Plate sank beneath North America. About 30
        million years ago it started turning into a transform boundary, where the Pacific Plate slides northwest past
        North America along the San Andreas Fault system (Atwater, 1970).
      </p>

      <Figure img={images.carrizoPlain} eager />

      <p>
        Almost everything in the region&rsquo;s landscape comes out of that switch: the granite of the Peninsular
        Ranges, the schist on Catalina Island, the Channel Islands, the oil under Long Beach, the San Gabriel Mountains
        and the earthquakes people here plan around. This site follows that history in order and shows the evidence
        geologists used to work it out.
      </p>

      <h3>Questions this site answers</h3>
      <ul>
        <li>What kind of plate boundary made the oldest rocks here, and what did it leave behind?</li>
        <li>When and why did the subduction zone turn into the San Andreas Fault?</li>
        <li>How did that change rotate a whole mountain range and open the Los Angeles Basin?</li>
        <li>What do the Ice Age fossils, shorelines and lake beds record?</li>
        <li>What does this history mean for the earthquakes Southern California still faces?</li>
      </ul>

      <h3>The four eras as rock layers</h3>
      <p>
        Like layers of rock, the youngest era is on top and the oldest is at the bottom. Click a layer to open its tab.
        The{' '}
        <a
          href="#panel-evidence"
          onClick={(e) => {
            e.preventDefault()
            open('evidence')
          }}
        >
          How We Know
        </a>{' '}
        tab explains the evidence behind the dates.
      </p>
      <ol className="timeline">
        {[...eras].reverse().map((era) => (
          <li key={era.id}>
            <button onClick={() => open(era.id)}>
              <span className="when">{era.when}</span>
              <span className="what">{era.what}</span>
              <span className="gist">{era.gist}</span>
            </button>
          </li>
        ))}
      </ol>

      <h3>Connection to the course</h3>
      <p>
        The course&rsquo;s starting idea is that the present is the key to the past. The San Andreas Fault shows it
        well. A stream crossing the fault at Wallace Creek shows it has slipped an average of about 34 mm a year for the
        last 3,700 years (Sieh &amp; Jahns, 1984). Run motion like that backward over millions of years and it explains
        why matching rocks now sit hundreds of kilometers apart.
        The topic also touches plate tectonics, sedimentary basins, paleogeography and the end-Pleistocene extinction
        of large mammals at Rancho La Brea.
      </p>

      <Figure img={images.sanGabriel} />
    </>
  )
}
