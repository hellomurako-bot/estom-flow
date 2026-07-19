interface HeaderProps { onHome: () => void }

export function Header({ onHome }: HeaderProps) {
  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={onHome} aria-label="Estom Flow home">
        <span className="brand-mark" aria-hidden="true">E</span>
        <span>Estom <em>Flow</em></span>
      </button>
      <div className="secure-note"><span aria-hidden="true">✦</span> Made for meaningful gifts</div>
    </header>
  )
}
