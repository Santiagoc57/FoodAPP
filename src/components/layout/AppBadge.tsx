interface AppBadgeProps {
  compact?: boolean
}

export function AppBadge({ compact = false }: AppBadgeProps) {
  return (
    <div
      className={`avatar-chip ${compact ? 'avatar-chip--compact' : ''}`}
      aria-label="Come de una"
      title="Come de una"
    >
      <span className="avatar-chip__letters">CDU</span>
    </div>
  )
}
