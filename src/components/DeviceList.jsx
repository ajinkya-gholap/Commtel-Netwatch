import DeviceCard from './DeviceCard.jsx'
import EmptyState from './EmptyState.jsx'

export default function DeviceList({ devices, selectedId, onSelect, onReset }) {
  if (devices.length === 0) {
    return (
      <EmptyState>
        <button type="button" className="empty-state__button" onClick={onReset}>
          Clear filters
        </button>
      </EmptyState>
    )
  }

  return (
    <div className="device-list">
      {devices.map((device) => (
        <DeviceCard
          key={device.id}
          device={device}
          isSelected={device.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
