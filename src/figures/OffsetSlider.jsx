import { useState } from 'react'

// Pinnacles and Neenach Volcanics are 315 km apart along the fault (Matthews, 1976)
const OFFSET = 315
const PX_PER_KM = 0.8
const NEENACH_Y = 320
const FAULT_X = 240

function halfField(cy, side) {
  // left or right half of one oval volcanic field, cut by the fault line
  const sweep = side === 'left' ? 0 : 1
  return `M${FAULT_X},${cy - 40} A50,40 0 0 ${sweep} ${FAULT_X},${cy + 40} Z`
}

function Arrow({ x, y1, y2 }) {
  const dir = y2 < y1 ? -1 : 1
  return (
    <g stroke="#14532d" strokeWidth="3" fill="none" strokeLinecap="round">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <polyline points={`${x - 8},${y2 - 10 * dir} ${x},${y2} ${x + 8},${y2 - 10 * dir}`} />
    </g>
  )
}

export default function OffsetSlider() {
  const [km, setKm] = useState(0)
  const lined = km === OFFSET
  const pinnaclesY = NEENACH_Y - OFFSET * PX_PER_KM + km * PX_PER_KM

  let readout = `Today: the two formations sit ${OFFSET} km apart along the fault.`
  if (lined) readout = 'Lined up. The two halves fit back together as one volcanic field, about 23.5 million years old.'
  else if (km > 0) readout = `${km} km slid back, ${OFFSET - km} km to go.`

  return (
    <figure className="interactive">
      <svg viewBox="0 0 480 400" role="img" aria-labelledby="offset-title offset-desc">
        <title id="offset-title">The Pinnacles and Neenach Volcanics on either side of the San Andreas Fault</title>
        <desc id="offset-desc">
          A straight fault runs down the middle. The Pinnacles Volcanics, the left half of an oval, sit on the Pacific
          side near the top. The Neenach Volcanics, the right half, sit on the North American side near the bottom.
          Moving the slider slides the Pacific side south until the halves meet.
        </desc>

        <rect x="0" y="0" width={FAULT_X} height="400" fill="#bbf7d0" opacity="0.35" />
        <rect x={FAULT_X} y="0" width={480 - FAULT_X} height="400" fill="#f0fdf4" />

        <g fill="#14532d" fontSize="16">
          <text x="248" y="26">San Andreas Fault</text>
          <text x="12" y="390">Pacific Plate</text>
          <text x="468" y="390" textAnchor="end">
            North American Plate
          </text>

          <text x="306" y={NEENACH_Y - 4}>Neenach</text>
          <text x="306" y={NEENACH_Y + 16}>Volcanics</text>

          <line x1="380" y1="210" x2="460" y2="210" stroke="#14532d" strokeWidth="3" />
          <text x="420" y="200" textAnchor="middle" fontSize="14">
            100 km
          </text>

          <text x="452" y="50" textAnchor="middle" fontWeight="700">
            N
          </text>
        </g>
        <Arrow x={452} y1={88} y2={58} />

        <Arrow x={110} y1={230} y2={170} />
        <Arrow x={330} y1={120} y2={180} />

        <line x1={FAULT_X} y1="36" x2={FAULT_X} y2="372" stroke="#14532d" strokeWidth="3" />

        <path d={halfField(NEENACH_Y, 'right')} fill="#a16207" stroke="#14532d" strokeWidth="1.5" />

        <g>
          <path d={halfField(pinnaclesY, 'left')} fill="#a16207" stroke="#14532d" strokeWidth="1.5" />
          <g fill="#14532d" fontSize="16" textAnchor="end">
            <text x="172" y={pinnaclesY - 4}>Pinnacles</text>
            <text x="172" y={pinnaclesY + 16}>Volcanics</text>
          </g>
        </g>

        {lined && (
          <ellipse
            cx={FAULT_X}
            cy={NEENACH_Y}
            rx="58"
            ry="48"
            fill="none"
            stroke="#14532d"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
        )}
      </svg>

      <label htmlFor="offset-range">Slide the Pacific Plate back along the fault</label>
      <input
        id="offset-range"
        type="range"
        min="0"
        max={OFFSET}
        step="5"
        value={km}
        aria-valuetext={`${km} kilometers`}
        onChange={(e) => setKm(Number(e.target.value))}
      />
      <div className="range-ends" aria-hidden="true">
        <span>Today</span>
        <span>{OFFSET} km back</span>
      </div>
      <p className="readout" aria-live="polite">
        {readout}
      </p>
      <figcaption>
        Interactive figure 1. A sketch, not a map: the fault is drawn straight with north at the top. The 315 km
        offset and the 23.5 million year age are from Matthews (1976). Drawn for this site.
      </figcaption>
    </figure>
  )
}
