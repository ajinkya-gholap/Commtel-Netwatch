import { classes } from '../utils/format.js'

// A single number + label tile. `tone` drives the accent colour and has a
// default so callers who don't care about colour can omit it.
export default function StatTile({ label, value, tone = 'neutral' }) {
  return (
    <div className={classes('stat-tile', { [`stat-tile--${tone}`]: true })}>
      <p className="stat-tile__value">{value}</p>
      <p className="stat-tile__label">{label}</p>
    </div>
  )
}
