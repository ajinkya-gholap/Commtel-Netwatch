// `children` lets the parent decide what action to offer (here, a
// "Clear filters" button) without EmptyState knowing anything about filters.
export default function EmptyState({ title = 'No devices match', children }) {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      <p className="empty-state__hint">Try widening your search or resetting the filters.</p>
      {children}
    </div>
  )
}
