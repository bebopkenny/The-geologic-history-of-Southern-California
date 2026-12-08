import Figure from '../Figure.jsx'
import RotationSlider from '../figures/RotationSlider.jsx'
import { images } from '../images.js'

export default function Transform() {
  return (
    <>
      <p className="lede">
        About 30 million years ago the spreading ridge between the Pacific and Farallon Plates reached the trench off
        Southern California. Where it touched, the Farallon Plate was used up, and the Pacific Plate met North America
        directly. The Pacific Plate moves northwest compared with North America, so the two plates started sliding past
        each other (Atwater, 1970).
      </p>

      <h3>A boundary that grew in both directions</h3>
      <p>
        The contact started at a single point and spread. Its northern end, the Mendocino triple junction, moved north up
        the coast, and its southern end moved south. The coast between the two ends became a transform boundary, and that
        stretch has been getting longer ever since (Atwater, 1970).
      </p>

      <h3>Microplates captured by the Pacific Plate</h3>
      <p>
        Not all of the Farallon Plate went down at once. Small pieces near the ridge, such as the Monterey microplate,
        slowed down as spreading behind them slowed. Around 20 million years ago the Pacific Plate captured the Monterey
        microplate, which was already partly pushed under California. From then on, the crust resting on top of it was
        dragged northwest from below (Nicholson et al., 1994).
      </p>

      <h3>A mountain range turned sideways</h3>
      <p>
        The western Transverse Ranges run east to west, from the northern Channel Islands to the Santa Monica Mountains,
        across the north&ndash;south grain of most of California. Their middle Miocene lavas record magnetic directions
        turned 64&deg; to 81&deg; clockwise, and Santa Cruz and San Miguel Islands show even larger turns (Kamerling
        &amp; Luyendyk, 1979).
      </p>
      <p>
        Turning those directions back to north swings the whole block counterclockwise around a pivot near its eastern
        end, which puts its western end far to the south of where it sits now. Nicholson et al. (1994) explained the turn
        as the captured microplate shearing the block from below. Move the slider to watch it happen.
      </p>

      <RotationSlider />

      <Figure img={images.anacapa} />

      <h3>Crust pulled apart into rift basins</h3>
      <p>
        The same plate motion stretched the crust. In the central Transverse Ranges the Soledad basin opened as a rift in
        the latest Oligocene, with volcanism and fast sinking. Alluvial fans and debris flows from the rising rift walls
        filled it with gravel and sand, which is now the Vasquez Formation (Hendrix &amp; Ingersoll, 1987). Luyendyk
        (1991) found that across Southern California, the crust turned in zones that were being stretched at the same
        time.
      </p>

      <Figure img={images.vasquezRocks} />

      <h3>The Gulf of California opens</h3>
      <p>
        Around 6 million years ago the plate boundary jumped inland. Volcanic layers matched across the northern Gulf of
        California show at least 255 km of offset since about 6.3 million years ago. By 4.7 million years ago nearly all
        the plate motion in the region was taking place inside the gulf (Oskin et al., 2001). Baja California moved
        northwest with the Pacific Plate, and the boundary linked up north through the Salton Trough to the southern San
        Andreas Fault.
      </p>
      <p>
        Ingersoll and Rumelhart (1999) argue that the southern San Andreas carried little plate motion before then. If
        they are right, the fault that defines Southern California today became the main plate boundary only in the
        last 6 million years.
      </p>

      <Figure img={images.gulfOfCalifornia} />
    </>
  )
}
