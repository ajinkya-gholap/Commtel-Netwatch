import StatTile from './StatTile.jsx'

// Takes the full (unfiltered) device list and renders summary tiles.
// All counting happens here from Device getters — no raw field access.
export default function StatsRow({ devices }) {
  const online = devices.filter((d) => d.isOnline).length
  const degraded = devices.filter((d) => d.isDegraded).length
  const offline = devices.filter((d) => d.isOffline).length

  const avgUptime =
    devices.reduce((sum, d) => sum + d.uptimePct, 0) / (devices.length || 1)

  let uptimeTone = 'good'
  if (avgUptime < 95) uptimeTone = 'poor'
  else if (avgUptime < 99) uptimeTone = 'fair'

  return (
    <section className="stats-row">
      <StatTile label="Online" value={online} tone="good" />
      <StatTile label="Degraded" value={degraded} tone={degraded > 0 ? 'fair' : 'neutral'} />
      <StatTile label="Offline" value={offline} tone={offline > 0 ? 'poor' : 'neutral'} />
      <StatTile label="Avg. uptime" value={`${avgUptime.toFixed(1)}%`} tone={uptimeTone} />
    </section>
  )
}
