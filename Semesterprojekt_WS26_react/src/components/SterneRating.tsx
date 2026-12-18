import { useState } from 'react'

type Props = {
  wert: number
  onChange?: (wert: number) => void
}

function SterneRating({ wert, onChange }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const angezeigterWert = hover ?? wert

  return (
    <span
      className="sterne-rating"
      role={onChange ? 'radiogroup' : 'img'}
      aria-label={`${wert} von 5 Sternen`}
    >
      {[1, 2, 3, 4, 5].map((stern) => {
        const zeichen = stern <= angezeigterWert ? '★' : '☆'

        if (!onChange) {
          return (
            <span key={stern} className="stern">
              {zeichen}
            </span>
          )
        }

        return (
          <label
            key={stern}
            className="stern"
            onMouseEnter={() => setHover(stern)}
            onMouseLeave={() => setHover(null)}
          >
            <input
              type="radio"
              name="rating"
              value={stern}
              aria-label={`${stern} Sterne`}
              checked={wert === stern}
              onChange={() => onChange(stern)}
              onFocus={() => setHover(stern)}
              onBlur={() => setHover(null)}
            />
            <span aria-hidden="true">{zeichen}</span>
          </label>
        )
      })}
    </span>
  )
}

export default SterneRating
