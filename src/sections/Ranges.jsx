import Figure from '../Figure.jsx'
import { images } from '../images.js'

export default function Ranges() {
  return (
    <>
      <p className="lede">
        The Los Angeles Basin is a deep low in the crust filled with sediment, and the mountains around it are still
        rising. Both formed as the plate boundary changed around them. Ingersoll and Rumelhart (1999) split the
        basin&rsquo;s history into three stages that match the microplate captures on the last tab.
      </p>

      <h3>Three stages of the Los Angeles Basin</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">Stage</th>
            <th scope="col">When</th>
            <th scope="col">What happened</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Transrotation</td>
            <td>18 to 12 million years ago</td>
            <td>The western Transverse Ranges turned clockwise while the crust around them stretched.</td>
          </tr>
          <tr>
            <td>Transtension</td>
            <td>12 to 6 million years ago</td>
            <td>
              A releasing bend in the San Gabriel&ndash;Chino Hills&ndash;Cristianitos fault, then the main plate
              boundary, pulled the basin open.
            </td>
          </tr>
          <tr>
            <td>Transpression</td>
            <td>6 million years ago to today</td>
            <td>After the Gulf of California opened, the boundary moved to the San Andreas and the basin began to be squeezed.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sources: Ingersoll &amp; Rumelhart (1999); Luyendyk (1991) for rotation inside stretching zones.
      </p>

      <h3>A deep basin full of marine sediment</h3>
      <p>
        While the basin was being pulled apart, its floor sank below sea level and filled with marine mud and sand.
        Seismic surveys show how much. Along a line from Seal Beach to the Mojave Desert, the basin is 8 to 9 km deep at
        its deepest point (Fuis et al., 2001), about the height of Mount Everest.
      </p>

      <h3>Oil from the basin fill</h3>
      <p>
        The same fill turned out to be close to an ideal place to make and trap oil. The USGS points to the basin&rsquo;s
        rich source rocks, thick sandstone reservoirs and large folded traps. The basin has one of the highest
        concentrations of crude oil in the world: 68 named oil fields in about 450 square miles, ten of them holding
        more than a billion barrels each. Wilmington-Belmont, under Long Beach and the harbor, is the fourth largest oil
        field in the United States (Gautier et al., 2012).
      </p>

      <Figure img={images.wilmingtonOil} />

      <h3>Squeezed at the Big Bend</h3>
      <p>
        North of Los Angeles the San Andreas Fault bends to a more westerly course, then swings back northwest. Along a straight fault two
        plates can slide past each other, but across a bend like this they also push into each other. That is the
        transpression in the table above. Luyendyk (1991) found that the zone between the plates started narrowing in
        Pliocene time while the clockwise rotation kept going, and that the rotation probably continues today.
      </p>

      <h3>The San Gabriel and San Bernardino Mountains rise</h3>
      <p>
        Rocks cool as erosion brings them up toward the surface, and minerals like apatite record when that happened.
        In the San Gabriel Mountains the latest phase of cooling began about 7 million years ago, when squeezing
        started, and may have sped up about 3 million years ago. The San Bernardino Mountains are higher on average but
        less carved up by erosion, which suggests their rise began only within the last 3 million years (Blythe et al.,
        2000).
      </p>

      <div className="pair">
        <Figure img={images.sanGabriel} />
        <Figure img={images.devilsPunchbowl} />
      </div>
    </>
  )
}
