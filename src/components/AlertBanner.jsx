// Pattern: guard clause / early return null.
// Renders nothing at all when there is no critical device — this is a real
// "is there anything to show" check, not a stylistic ternary, so an early
// return reads clearer than wrapping the whole JSX tree in a condition.
export default function AlertBanner({ devices, onInspect }) {
  const criticalDevices = devices.filter((d) => d.isCritical)

  if (criticalDevices.length === 0) {
    return null
  }

  const worst = [...criticalDevices].sort((a, b) => a.healthScore - b.healthScore)[0]

  return (
    <div className="alert-banner" role="alert">
      <p className="alert-banner__text">
        <strong>{worst.name}</strong> at {worst.site} is critical — {worst.statusLabel.toLowerCase()},{' '}
        {worst.alerts} {worst.alerts === 1 ? 'alert' : 'alerts'} active.
      </p>
      <button
        type="button"
        className="alert-banner__button"
        onClick={() => onInspect(worst.id)}
      >
        Inspect
      </button>
    </div>
  )
}
