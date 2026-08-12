// Raw device records — stands in for a backend API response.
// Treated as read-only everywhere downstream: nothing mutates this array.
const devices = [
  { id: 'DEV-1001', name: 'Core Router A', type: 'router', ip: '10.20.0.1', site: 'Mumbai HQ', status: 'online', uptimePct: 99.9, bandwidthMbps: 420, capacityMbps: 1000, alerts: 0, firmware: '4.8.1', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-1002', name: 'Core Router B', type: 'router', ip: '10.20.0.2', site: 'Mumbai HQ', status: 'warning', uptimePct: 97.4, bandwidthMbps: 960, capacityMbps: 1000, alerts: 3, firmware: '4.6.0', lastSeenMinsAgo: 2, maintenanceWindow: null },
  { id: 'DEV-1003', name: 'Edge Switch 12', type: 'switch', ip: '10.20.1.12', site: 'Mumbai HQ', status: 'online', uptimePct: 99.5, bandwidthMbps: 180, capacityMbps: 1000, alerts: 0, firmware: '2.3.4', lastSeenMinsAgo: 1, maintenanceWindow: null },
  { id: 'DEV-1004', name: 'Perimeter Firewall', type: 'firewall', ip: '10.20.0.254', site: 'Mumbai HQ', status: 'warning', uptimePct: 95.1, bandwidthMbps: 300, capacityMbps: 500, alerts: 1, firmware: '9.1.0', lastSeenMinsAgo: 4, maintenanceWindow: '2026-08-14 01:00 IST' },
  { id: 'DEV-1005', name: 'Lobby Camera 1', type: 'camera', ip: '10.20.2.11', site: 'Mumbai HQ', status: 'online', uptimePct: 99.8, bandwidthMbps: 12, capacityMbps: 50, alerts: 0, firmware: '1.9.2', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-1006', name: 'Parking NVR', type: 'nvr', ip: '10.20.2.2', site: 'Mumbai HQ', status: 'offline', uptimePct: 62.3, bandwidthMbps: 0, capacityMbps: 200, alerts: 4, firmware: '3.0.5', lastSeenMinsAgo: 341, maintenanceWindow: null },

  { id: 'DEV-2001', name: 'Core Switch 1', type: 'switch', ip: '10.30.0.1', site: 'Pune DC', status: 'online', uptimePct: 99.97, bandwidthMbps: 4200, capacityMbps: 10000, alerts: 0, firmware: '2.4.0', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-2002', name: 'Core Switch 2', type: 'switch', ip: '10.30.0.2', site: 'Pune DC', status: 'online', uptimePct: 99.6, bandwidthMbps: 3100, capacityMbps: 10000, alerts: 0, firmware: '2.4.0', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-2003', name: 'DC Firewall Cluster', type: 'firewall', ip: '10.30.0.254', site: 'Pune DC', status: 'warning', uptimePct: 98.2, bandwidthMbps: 1850, capacityMbps: 2000, alerts: 2, firmware: '9.1.0', lastSeenMinsAgo: 1, maintenanceWindow: null },
  { id: 'DEV-2004', name: 'Rack 7 Temp Sensor', type: 'sensor', ip: '10.30.4.7', site: 'Pune DC', status: 'online', uptimePct: 100, bandwidthMbps: 1, capacityMbps: 10, alerts: 0, firmware: '1.2.0', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-2005', name: 'Rack 12 Humidity Sensor', type: 'sensor', ip: '10.30.4.12', site: 'Pune DC', status: 'warning', uptimePct: 91.0, bandwidthMbps: 1, capacityMbps: 10, alerts: 1, firmware: '1.0.1', lastSeenMinsAgo: 6, maintenanceWindow: null },
  { id: 'DEV-2006', name: 'DR Uplink Router', type: 'router', ip: '10.30.0.9', site: 'Pune DC', status: 'offline', uptimePct: 40.5, bandwidthMbps: 0, capacityMbps: 1000, alerts: 5, firmware: '4.2.0', lastSeenMinsAgo: 812, maintenanceWindow: '2026-08-13 23:00 IST' },

  { id: 'DEV-3001', name: 'Branch Router', type: 'router', ip: '10.40.0.1', site: 'Bengaluru Branch', status: 'online', uptimePct: 99.2, bandwidthMbps: 210, capacityMbps: 500, alerts: 0, firmware: '4.8.1', lastSeenMinsAgo: 1, maintenanceWindow: null },
  { id: 'DEV-3002', name: 'Branch Switch', type: 'switch', ip: '10.40.1.1', site: 'Bengaluru Branch', status: 'online', uptimePct: 98.9, bandwidthMbps: 140, capacityMbps: 1000, alerts: 0, firmware: '2.3.4', lastSeenMinsAgo: 1, maintenanceWindow: null },
  { id: 'DEV-3003', name: 'Reception Camera', type: 'camera', ip: '10.40.2.5', site: 'Bengaluru Branch', status: 'warning', uptimePct: 96.4, bandwidthMbps: 8, capacityMbps: 50, alerts: 1, firmware: '0.9.0', lastSeenMinsAgo: 3, maintenanceWindow: null },
  { id: 'DEV-3004', name: 'Branch Firewall', type: 'firewall', ip: '10.40.0.254', site: 'Bengaluru Branch', status: 'online', uptimePct: 99.1, bandwidthMbps: 90, capacityMbps: 500, alerts: 0, firmware: '9.1.0', lastSeenMinsAgo: 2, maintenanceWindow: null },

  { id: 'DEV-4001', name: 'Site Router', type: 'router', ip: '10.50.0.1', site: 'Chennai Warehouse', status: 'warning', uptimePct: 93.8, bandwidthMbps: 480, capacityMbps: 500, alerts: 2, firmware: '4.1.0', lastSeenMinsAgo: 5, maintenanceWindow: null },
  { id: 'DEV-4002', name: 'Loading Dock Camera', type: 'camera', ip: '10.50.2.3', site: 'Chennai Warehouse', status: 'online', uptimePct: 99.4, bandwidthMbps: 10, capacityMbps: 50, alerts: 0, firmware: '1.9.2', lastSeenMinsAgo: 0, maintenanceWindow: null },
  { id: 'DEV-4003', name: 'Cold Storage Sensor', type: 'sensor', ip: '10.50.4.1', site: 'Chennai Warehouse', status: 'online', uptimePct: 99.9, bandwidthMbps: 1, capacityMbps: 10, alerts: 0, firmware: '1.2.0', lastSeenMinsAgo: 0, maintenanceWindow: '2026-08-16 02:00 IST' },
]

export default devices
