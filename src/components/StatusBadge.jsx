import { classes } from '../utils/format.js'

// Renders a small coloured pill for a device's status.
// Pattern: if / else if / else chain assigning to a variable before return.
export default function StatusBadge({ device, size = 'md' }) {
  let modifier

  if (device.isOnline) {
    modifier = 'badge--online'
  } else if (device.isDegraded) {
    modifier = 'badge--warning'
  } else if (device.isOffline) {
    modifier = 'badge--offline'
  } else {
    modifier = 'badge--unknown'
  }

  return (
    <span className={classes('badge', { [modifier]: true, [`badge--${size}`]: true })}>
      {device.statusLabel}
    </span>
  )
}
