import StatusBadge from './StatusBadge.jsx'
import { classes, pluralize } from '../utils/format.js'

export default function DeviceCard({ device, isSelected = false, onSelect }) {
  // Pattern: if / else if / else chain assigning to a variable before return.
  // Four genuinely different situations map to four different sentences —
  // not a lookup-friendly one-liner, so a chain reads clearer than a ternary.
  let footerNote
  if (device.isOffline) {
    footerNote = `No heartbeat for ${device.lastSeenText}`
  } else if (device.isSaturated) {
    footerNote = `Link saturated at ${device.loadPct}%`
  } else if (device.isFirmwareStale) {
    footerNote = `Firmware ${device.firmware} is out of date`
  } else {
    footerNote = `Seen ${device.lastSeenText}`
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      onSelect(device.id)
    }
  }

  return (
    <div
      className={classes('card', {
        'card--selected': isSelected,
        'card--offline': device.isOffline,
      })}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(device.id)}
      onKeyDown={handleKeyDown}
    >
      <div className="card__header">
        <h3 className="card__name">{device.name}</h3>
        <StatusBadge device={device} size="sm" />
      </div>

      <p className="card__meta">
        {device.ip} · {device.site}
      </p>

      <div className="card__row">
        <span className="card__health">
          Health {device.healthScore}
        </span>
        {/* Pattern: && short-circuit — the alert chip only exists when there is something to show. */}
        {device.alerts > 0 && (
          <span className="card__alert-chip">
            {device.alerts} {pluralize(device.alerts, 'alert')}
          </span>
        )}
      </div>

      <p className="card__footer">
        {/* Pattern: ternary inside JSX — small inline maintenance/no-maintenance choice. */}
        {device.isUnderMaintenance ? `Maintenance scheduled: ${device.maintenanceWindow}` : footerNote}
      </p>
    </div>
  )
}
