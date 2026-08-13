import StatusBadge from './StatusBadge.jsx'
import { classes } from '../utils/format.js'

export default function DeviceDetail({ device, onClose }) {
  // Pattern: if / else if / else chain assigning to a variable before return.
  // Five distinct operational cases, checked in priority order (an offline
  // device always outranks a merely-saturated one) — exactly what a chain
  // is for, and not expressible cleanly as a ternary or lookup table.
  let recommendedAction
  if (device.isOffline) {
    recommendedAction = 'Dispatch a field engineer — device is unreachable.'
  } else if (device.isCritical && device.isUnderMaintenance) {
    recommendedAction = `Wait for the scheduled window (${device.maintenanceWindow}).`
  } else if (device.isSaturated) {
    recommendedAction = 'Raise a capacity request — link is running hot.'
  } else if (device.isFirmwareStale) {
    recommendedAction = `Schedule a firmware upgrade from ${device.firmware}.`
  } else {
    recommendedAction = 'No action needed.'
  }

  return (
    <aside className="device-detail">
      <div className="device-detail__header">
        <h2>{device.name}</h2>
        <button type="button" className="device-detail__close" onClick={onClose} aria-label="Close detail panel"> ×</button>
      </div>

      <StatusBadge device={device} size="md" />

      <dl className="device-detail__facts">
        <dt>IP</dt>
        <dd>{device.ip}</dd>
        <dt>Site</dt>
        <dd>{device.site}</dd>
        <dt>Type</dt>
        <dd>{device.type}</dd>
        <dt>Firmware</dt>
        <dd>{device.firmware}</dd>
        <dt>Last seen</dt>
        <dd>{device.lastSeenText}</dd>
        <dt>Load</dt>
        <dd>{device.loadPct}%</dd>
      </dl>

      <div className="device-detail__health">
        <p>
          Health score: {device.healthScore} ({device.healthBand})
        </p>
        <div className="health-bar">
          <div
            className={classes('health-bar__fill', { [`health-bar__fill--${device.healthBand}`]: true })}
            style={{ width: `${device.healthScore}%` }}
          />
        </div>
      </div>

      <p className="device-detail__action">
        <strong>Recommended action:</strong> {recommendedAction}
      </p>
    </aside>
  )
}
