import { useState } from 'react'
import rawDevices from './data/devices.js'
import Device from './models/Device.js'
import Header from './components/Header.jsx'
import AlertBanner from './components/AlertBanner.jsx'
import StatsRow from './components/StatsRow.jsx'
import FilterBar from './components/FilterBar.jsx'
import DeviceList from './components/DeviceList.jsx'
import DeviceDetail from './components/DeviceDetail.jsx'


const DEFAULT_FILTERS = { query: '', status: 'all', site: 'all', sort: 'health' }

export default function App() {
  // The only two pieces of state in the whole app.
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [selectedId, setSelectedId] = useState(null)

  // Everything below is derived during render — never stored separately.
  const allDevices = Device.fromList(rawDevices)
  const sites = [...new Set(allDevices.map((d) => d.site))]

  let visibleDevices = allDevices.filter((d) => {
    if (filters.status !== 'all' && d.status !== filters.status) return false
    if (filters.site !== 'all' && d.site !== filters.site) return false
    return d.matches(filters.query)
  })

  // Copy before sorting — never mutate the derived array in place carelessly,
  // and definitely never the raw source data.
  visibleDevices = [...visibleDevices].sort((a, b) => {
    if (filters.sort === 'name') return a.name.localeCompare(b.name)
    if (filters.sort === 'load') return b.loadPct - a.loadPct
    return a.healthScore - b.healthScore // 'health': worst first
  })

  const selectedDevice = visibleDevices.find((d) => d.id === selectedId) ?? null

  function handleSelect(id) {
    setSelectedId((current) => (current === id ? null : id))
  }

  function handleReset() {
    setFilters(DEFAULT_FILTERS)
  }

  return (
    <div className="app">
      <Header devices={allDevices} />
      <AlertBanner devices={allDevices} onInspect={handleSelect} />
      <StatsRow devices={allDevices} />
      <FilterBar
        filters={filters}
        sites={sites}
        resultCount={visibleDevices.length}
        onFilterChange={setFilters}
        onReset={handleReset}
      />

      <div className="app__main">
        <DeviceList
          devices={visibleDevices}
          selectedId={selectedId}
          onSelect={handleSelect}
          onReset={handleReset}
        />

        {selectedDevice && (
          <DeviceDetail device={selectedDevice} onClose={() => setSelectedId(null)} />
        )}
      </div>
    </div>
  )
}
