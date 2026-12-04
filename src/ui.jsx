const icons = {
  play: 'M7 4l13 8-13 8z',
  server: 'M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}

export function Icon({ name, className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={className} aria-hidden>
      <path d={icons[name]} />
    </svg>
  )
}

// Forum-style panel: title bar on top, body unpadded so lists can run edge to edge.
export function Box({ title, right, className = '', children }) {
  return (
    <section className={`overflow-hidden rounded-[3px] border border-line bg-box ${className}`}>
      {title && (
        <h2 className="flex items-center justify-between gap-2 bg-bar px-3 py-2 text-xs font-bold text-ink">
          {title}
          {right}
        </h2>
      )}
      {children}
    </section>
  )
}
