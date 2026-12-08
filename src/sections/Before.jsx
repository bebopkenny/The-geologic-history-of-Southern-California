import Figure from '../Figure.jsx'
import { images } from '../images.js'

export default function Before() {
  return (
    <>
      <p className="lede">
        For much of the Mesozoic Era, the edge of North America was a subduction zone, much like the west coast of South
        America is today. The oceanic Farallon Plate moved east and sank beneath the continent at a trench offshore.
        Water driven out of the sinking plate lowered the melting point of the mantle above it, and the magma that formed
        rose to feed a chain of volcanoes (Langmuir &amp; Broecker, 2012).
      </p>

      <h3>Granite from the roots of old volcanoes</h3>
      <p>
        The volcanoes have long since worn away. The magma chambers under them cooled slowly into granitic rock, and
        erosion has now brought that rock to the surface. In Southern California it forms the Peninsular Ranges
        batholith, the largest piece of a Cretaceous volcanic arc that once ran from northern California to southern
        Baja California. The Sierra Nevada is another piece of the same arc.
      </p>
      <p>
        Radiometric dating shows the Peninsular Ranges batholith formed in two parts. A western belt formed between 140
        and 105 million years ago, and an eastern belt formed between 105 and 80 million years ago as the arc moved
        inland. Its most common rock is tonalite, a light grey relative of granite (Silver &amp; Chappell, 1988).
      </p>

      <Figure img={images.stonewallPeak} />

      <h3>Schist from inside the subduction zone</h3>
      <p>
        Sea-floor mud and crust dragged down with the sinking plate were squeezed and heated into metamorphic rock. On
        Santa Catalina Island this rock is the Catalina Schist. Its lowest layer is blueschist, which formed at about
        300&nbsp;&deg;C and 9 kilobars, a pressure found roughly 30 km down. Above it sit greenschist and then
        amphibolite, which formed at about 450&nbsp;&deg;C and 600&nbsp;&deg;C (Platt, 1975).
      </p>
      <p>
        Normally rocks get hotter with depth, so hotter rock on top of cooler rock is backward. Platt read it as the sign
        of a subduction zone that had only just started, where the hot mantle above the sinking plate was baking the
        first slices of crust pushed under it (Platt, 1975). By about 95 million years ago the schist had been carried
        back up into the shallow crust (Grove &amp; Bebout, 1995).
      </p>

      <Figure img={images.catalinaBlueschist} />

      <h3>Schist pushed under the continent</h3>
      <p>
        A second set of schists, the Pelona and Orocopia Schists, is exposed in the San Gabriel and Orocopia Mountains.
        Zircon grains in them show that their original sediment was laid down less than 70 to 80 million years ago,
        much of it worn off the Mojave Desert and Transverse Ranges. Within 10 to 15 million years that sediment had been
        pushed 20 to 35 km under the continent and recrystallized. Getting it that deep that fast took thrusting of at
        least 4 to 12 mm a year (Jacobson et al., 2000).
      </p>

      <h3>The end of subduction</h3>
      <p>
        Subduction lasted as long as there was Farallon Plate left to sink. The sea-floor magnetic stripes show that the
        spreading ridge on the far side of the Farallon Plate, where it met the Pacific Plate, was getting closer to the
        trench. When the ridge reached the trench about 30 million years ago, the plate boundary began turning into the
        San Andreas system (Atwater, 1970).
      </p>
    </>
  )
}
