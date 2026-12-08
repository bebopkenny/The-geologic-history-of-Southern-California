import { useState } from 'react'

// middle Miocene lavas record 64 to 81 degrees of clockwise turn (Kamerling & Luyendyk, 1979)
const TURN = 80
const START_MA = 16
const PIVOT = { x: 390, y: 80 }
const LENGTH = 270

function Arrow({ x, y, length, label }) {
  // points straight up from (x, y); the parent group rotates it
  return (
    <g stroke="#a16207" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x} y1={y + length / 2} x2={x} y2={y - length / 2} />
      <polyline points={`${x - 9},${y - length / 2 + 11} ${x},${y - length / 2} ${x + 9},${y - length / 2 + 11}`} />
      {label && <title>{label}</title>}
    </g>
  )
}

function Block({ dashed }) {
  return (
    <rect
      x={PIVOT.x - LENGTH}
      y={PIVOT.y - 38}
      width={LENGTH}
      height="76"
      rx="8"
      fill={dashed ? 'none' : '#bbf7d0'}
      stroke="#14532d"
      strokeWidth="2"
      strokeDasharray={dashed ? '7 6' : undefined}
    />
  )
}

export default function RotationSlider() {
  const [elapsed, setElapsed] = useState(0)
  const ma = START_MA - elapsed
  const left = (TURN * ma) / START_MA // degrees of clockwise turn still to come
  const bearing = Math.round(TURN - left)

  const when = ma === 0 ? 'Today' : `${ma} million years ago`
  const readout =
    ma === START_MA
      ? `${when}: the lavas have just cooled, and their magnetic arrow points north.`
      : `${when}: the block has turned ${bearing}° clockwise, so the arrow now points ${bearing}° east of north.`

  return (
    <figure className="interactive">
      <svg viewBox="0 0 480 400" role="img" aria-labelledby="rotation-title rotation-desc">
        <title id="rotation-title">Clockwise rotation of the western Transverse Ranges block</title>
        <desc id="rotation-desc">
          A long block pivots around a point at its eastern end. In the middle Miocene it points south from the pivot.
          Moving the slider turns it clockwise about {TURN} degrees until it lies east to west, where a dashed outline
          shows its position today. An arrow inside the block shows the magnetic direction its lavas recorded.
        </desc>

        <rect x="0" y="0" width="480" height="400" fill="#f0fdf4" />

        <g fill="#14532d" fontSize="16" fontWeight="700" textAnchor="middle">
          <text x="440" y="30">
            N
          </text>
        </g>
        <g stroke="#14532d" strokeWidth="3" fill="none" strokeLinecap="round">
          <line x1="440" y1="70" x2="440" y2="40" />
          <polyline points="432,50 440,40 448,50" />
        </g>

        <Block dashed />
        <text x={PIVOT.x - LENGTH / 2} y={PIVOT.y - 48} fill="#14532d" fontSize="15" textAnchor="middle">
          Position today
        </text>

        <g transform={`rotate(${-left} ${PIVOT.x} ${PIVOT.y})`}>
          <Block />
          <g fill="#14532d" fontSize="14">
            <text x={PIVOT.x - LENGTH + 14} y={PIVOT.y - 12}>
              Channel Islands
            </text>
            <text x={PIVOT.x - 14} y={PIVOT.y - 12} textAnchor="end">
              Santa Monica Mtns
            </text>
          </g>
          <g transform={`rotate(${TURN} ${PIVOT.x - LENGTH / 2} ${PIVOT.y + 16})`}>
            <Arrow x={PIVOT.x - LENGTH / 2} y={PIVOT.y + 16} length={44} label="Magnetic direction recorded in the lava" />
          </g>
        </g>

        <circle cx={PIVOT.x} cy={PIVOT.y} r="7" fill="#14532d" />
        <text x={PIVOT.x + 12} y={PIVOT.y + 26} fill="#14532d" fontSize="14">
          Pivot
        </text>

        <g fontSize="14" fill="#14532d">
          <line x1="16" y1="372" x2="40" y2="372" stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
          <text x="48" y="377">
            Magnetic direction recorded in the lava
          </text>
        </g>
      </svg>

      <label htmlFor="rotation-range">Move through time</label>
      <input
        id="rotation-range"
        type="range"
        min="0"
        max={START_MA}
        step="1"
        value={elapsed}
        aria-valuetext={when}
        onChange={(e) => setElapsed(Number(e.target.value))}
      />
      <div className="range-ends" aria-hidden="true">
        <span>{START_MA} million years ago</span>
        <span>Today</span>
      </div>
      <p className="readout" aria-live="polite">
        {readout}
      </p>
      <figcaption>
        Interactive figure 2. A sketch, not a map. The block turns around a pivot near its eastern end, the way Kamerling
        and Luyendyk (1979) restored it, and the {TURN}&deg; total sits near the top of the 64&deg; to 81&deg; they
        measured. The turn is drawn at a steady rate to keep it simple. Kamerling and Luyendyk found most of it happened
        in the middle and late Miocene. Drawn for this site.
      </figcaption>
    </figure>
  )
}
