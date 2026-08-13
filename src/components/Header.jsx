// Title + a one-line summary that changes with fleet condition.
export default function Header({ devices }) {
  const siteCount = new Set(devices.map((d) => d.site)).size
  const needsAttention = devices.filter((d) => !d.isOnline).length

  const summary =
    needsAttention === 0
      ? `All ${devices.length} devices across ${siteCount} sites are healthy.`
      : `${needsAttention} ${needsAttention === 1 ? 'device needs' : 'devices need'} attention out of ${devices.length}.`

  return (
    <header className="header">
      <h1 className="header__title">Commtel NetWatch</h1>
      <p className="header__summary">{summary}</p>
    </header>
  )
}
