import Figure from '../Figure.jsx'
import { images } from '../images.js'

const quakes = [
  { year: 1857, name: 'Fort Tejon', mag: '7.9', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/ushis92' },
  { year: 1971, name: 'San Fernando', mag: '6.6', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/ci3347678' },
  { year: 1994, name: 'Northridge', mag: '6.7', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/ci3144585' },
  { year: 2019, name: 'Ridgecrest', mag: '7.1', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/ci38457511' },
]

export default function IceAge() {
  return (
    <>
      <p className="lede">
        The last 2.6 million years brought the ice ages, when sea level rose and fell as ice sheets grew and melted. In
        Southern California those swings played out on land that was still being pushed up, so the coast kept a record
        of both.
      </p>

      <h3>Old shorelines lifted into terraces</h3>
      <p>
        Waves cut flat benches into a coast wherever sea level holds still long enough. On the Palos Verdes Peninsula, 13
        of these marine terraces ring the hills like bathtub rings. Ward and Valensise (1994) used the heights of 211
        terrace remnants to work out the buried fault lifting the peninsula. They found it slips 3.0 to 3.7 mm a year
        and, if that rate has been steady, started moving 2.4 to 3.0 million years ago. They put its largest likely
        earthquake at about magnitude 6.75, perhaps once every 2,000 years.
      </p>

      <Figure img={images.palosVerdes} />

      <h3>When the northern Channel Islands were one island</h3>
      <p>
        During glacial times so much water was locked up in ice that sea level dropped far below today&rsquo;s. Off
        Santa Barbara, the four northern Channel Islands were joined into one larger island, known as Santarosae, and wide
        coastal lowlands lay above water. When the first known people lived on it, sea level was about 80 to 85 m lower
        than now. Rising seas since then have drowned much of that land (Reeder-Myers et al., 2015).
      </p>

      <h3>Rancho La Brea and the end of the megafauna</h3>
      <p>
        Natural asphalt, the heaviest part of the basin&rsquo;s oil, seeps to the surface at Rancho La Brea and traps
        animals that wander into it. Its fossils cover the last 50,000 years of Los Angeles history (Natural History
        Museums of Los Angeles County, n.d.).
      </p>
      <p>
        O&rsquo;Keefe and colleagues ran 172 new radiocarbon dates on large mammals from the site. Seven extinct species
        were gone by 12,900 years ago, before the sudden cold spell called the Younger Dryas. Their disappearance lined
        up with a drier climate, changing plants and a jump in large fires. The authors suggest that growing human
        pressure may have pushed an already drying, warming ecosystem past its limit (O&rsquo;Keefe et al., 2023). It
        is a local case of the course&rsquo;s point that past extinctions say something about modern conditions.
      </p>

      <div className="pair">
        <Figure img={images.laBrea} />
        <Figure img={images.smilodon} />
      </div>

      <h3>Lake Cahuilla in the Salton Trough</h3>
      <p>
        North of the Gulf of California, the plate boundary runs through the Salton Trough, low ground that has held a
        large lake again and again. A trench study at Coachella dated the last five or six high stands of ancient Lake
        Cahuilla since A.D. 800 (Philibosian et al., 2011).
      </p>

      <h3>Earthquakes on a plate boundary that is still moving</h3>
      <p>The motion that built the region has not stopped. Large earthquakes in the region since 1857 include:</p>
      <ul>
        {quakes.map((q) => (
          <li key={q.year}>
            {q.year} {q.name}, <a href={q.url}>magnitude {q.mag}</a>
          </li>
        ))}
      </ul>
      <p>
        The southernmost 100 km of the San Andreas Fault, along the Coachella Valley, has not ruptured in written
        history. The Coachella trenches point to its last big earthquake around 1690 and a typical gap of about 180
        years (Philibosian et al., 2011). The UCERF3 forecast gives a 93% chance of at least one magnitude 6.7 or larger
        earthquake in Southern California in the 30 years starting in 2014, and 60% for the Los Angeles region alone
        (Field et al., 2015).
      </p>

      <Figure img={images.northridge} />

      <h3>Conclusions</h3>
      <p>
        Southern California&rsquo;s rocks record a plate boundary that changed type. For more than 100 million years,
        subduction built the Peninsular Ranges granite and the Catalina and Pelona schists. From about 30 million years
        ago, the arrival of the Pacific Plate rotated the western Transverse Ranges and opened rift basins and the Los
        Angeles Basin. After about 6 million years ago, the San Andreas took over, the basin was squeezed, and the
        mountains around it rose.
      </p>
      <p>
        That motion continues. The San Andreas has slipped about 34 mm a year at Wallace Creek, the Palos Verdes Hills
        fault keeps lifting its terraces, and earthquake forecasts lean on the trench records from Pallett Creek and
        Coachella. The course&rsquo;s key idea works in both directions here. Slip rates measured in young landforms
        explain offsets of hundreds of kilometers in old rocks, and the old record of earthquakes is how geologists
        estimate what comes next.
      </p>
    </>
  )
}
