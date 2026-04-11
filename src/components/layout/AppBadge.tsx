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
      <span className="avatar-chip__icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="7.7" />
          <circle cx="12" cy="12" r="3.7" />
          <path d="M6.8 17.6c1.3 1.05 3.05 1.65 5.2 1.65s3.9-.6 5.2-1.65" />
        </svg>
      </span>
    </div>
  )
}
