export default function Navbar({ onMenuClick, title }) {
  return (
    <header className="topbar">
      <button className="topbar-menu-btn" onClick={onMenuClick} aria-label="Open navigation">
        ☰
      </button>
      <h2 className="topbar-title">{title}</h2>
    </header>
  );
}
