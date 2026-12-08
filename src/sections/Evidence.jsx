import Figure from '../Figure.jsx'
import OffsetSlider from '../figures/OffsetSlider.jsx'
import { images } from '../images.js'

export default function Evidence() {
  return (
    <>
      <p className="lede">
        Nobody watched the San Andreas Fault form. The history on this site was pieced together from five kinds of
        evidence, each of which can be checked in the field or the lab. These are the methods behind the results on the
        other tabs.
      </p>

      <h3>Rocks split in half by the fault</h3>
      <p>
        In 1976 Vincent Matthews compared two volcanic formations: the Pinnacles Volcanics in San Benito County and the
        Neenach Volcanics in northern Los Angeles County. Both are about 23.5 million years old, and both contain the
        same ten rock types stacked in the same order. They now sit on opposite sides of the San Andreas Fault, 315 km
        apart. Matthews concluded that they erupted as one volcanic field that the fault later cut in two and pulled
        apart (Matthews, 1976). Try it below by sliding the Pacific side back.
      </p>

      <OffsetSlider />

      <Figure img={images.pinnacles} />

      <h3>A stream bent by the fault</h3>
      <p>
        Wallace Creek runs down a hillside on the Carrizo Plain and crosses the San Andreas Fault. Where it crosses, the
        channel jogs 128 m sideways before carrying on downhill. Sieh and Jahns dated the sediments the creek left
        behind and worked out how long the jog took to build. The answer was an average slip of 33.9 mm a year over the
        last 3,700 years. Small gullies nearby record about 9.5 to 12.3 m of slip in each of the last three great
        earthquakes (Sieh &amp; Jahns, 1984).
      </p>

      <Figure img={images.wallaceCreek} />

      <h3>Trenches dug across the fault</h3>
      <p>
        At Pallett Creek, 55 km northeast of Los Angeles, Kerry Sieh dug trenches through marsh layers that the fault had
        broken. Sand that had erupted from shaken ground and faults that stopped at certain layers marked nine large
        earthquakes between the sixth century and 1857. They came on average about every 160 years, but the gaps ranged
        from about 50 years to about 300 (Sieh, 1978). Records like this are what modern earthquake forecasts are built
        on.
      </p>

      <h3>Magnetic directions frozen in lava</h3>
      <p>
        When lava cools, its magnetic minerals line up with Earth&rsquo;s magnetic field and keep that direction. Miocene
        lavas in the Santa Monica Mountains and on Anacapa Island should point north, but they point 64&deg; to 81&deg;
        east of north. The lavas did not cool wrong. The rocks themselves were turned clockwise afterward (Kamerling
        &amp; Luyendyk, 1979). The Birth of the Transform Boundary tab shows that turn.
      </p>

      <h3>Magnetic stripes on the sea floor</h3>
      <p>
        New ocean crust forms at spreading ridges and records the magnetic field as it cools. Earth&rsquo;s field flips
        every so often, so the sea floor carries stripes of normal and reversed magnetism on either side of the ridge.
        Tanya Atwater used the stripe pattern in the northeast Pacific to show that a trench sat off western North
        America until the ridge behind the Farallon Plate ran into it. She also showed that strike-slip motion on the
        San Andreas system began no earlier than 30 million years ago (Atwater, 1970).
      </p>
    </>
  )
}
