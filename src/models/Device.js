// Plain ES6 class — NOT a React component. This is the only "class" in the project.
// It wraps one raw device record and exposes every derived fact a component might need
// So no JSX file ever has to recompute anything.

// Minimum acceptable major firmware version, per device type.
const FIRMWARE_BASELINE = {
  router: 4,
  switch: 2,
  firewall: 9,
  camera: 1,
  nvr: 3,
  sensor: 1,
}

export default class Device {
  constructor(raw) {
    Object.assign(this, raw)
  }

  static fromList(rows) {
    return rows.map((row) => new Device(row))
  }

  get isOnline() {
    return this.status === 'online'
  }

  get isOffline() {
    return this.status === 'offline'
  }

  get isDegraded() {
    return this.status === 'warning'
  }

  get isCritical() {
    return this.isOffline || (this.isDegraded && this.alerts >= 2)
  }

  get isUnderMaintenance() {
    return Boolean(this.maintenanceWindow)
  }

  get loadPct() {
    if (!this.capacityMbps) return 0
    return Math.round((this.bandwidthMbps / this.capacityMbps) * 100)
  }

  get isSaturated() {
    return this.loadPct >= 90
  }

  get firmwareMajor() {
    return Number.parseInt(String(this.firmware).split('.')[0], 10)
  }

  get isFirmwareStale() {
    const baseline = FIRMWARE_BASELINE[this.type] ?? 0
    return this.firmwareMajor < baseline
  }

  get healthScore() {
    let score = this.uptimePct

    if (this.isOffline) score -= 40
    if (this.isDegraded) score -= 10
    score -= this.alerts * 5
    if (this.isSaturated) score -= 10
    if (this.isFirmwareStale) score -= 10

    return Math.max(0, Math.min(100, Math.round(score)))
  }

  get healthBand() {
    if (this.healthScore >= 90) return 'good'
    if (this.healthScore >= 70) return 'fair'
    return 'poor'
  }

  get statusLabel() {
    if (this.status === 'online') return 'Online'
    if (this.status === 'warning') return 'Degraded'
    if (this.status === 'offline') return 'Offline'
    return 'Unknown'
  }

  get lastSeenText() {
    const mins = this.lastSeenMinsAgo

    if (mins < 1) return 'just now'
    if (mins < 60) return `${mins} min ago`

    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours} hr ago`

    const days = Math.floor(hours / 24)
    return `${days} d ago`
  }

  matches(query) {
    const q = query.trim().toLowerCase()
    if (!q) return true

    return (
      this.name.toLowerCase().includes(q) ||
      this.ip.toLowerCase().includes(q) ||
      this.id.toLowerCase().includes(q) ||
      this.type.toLowerCase().includes(q)
    )
  }
}
