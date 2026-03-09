function Topbar({ onMenuClick }) {
  return (
    <div className="topbar">
      <button className="menu-btn" onClick={onMenuClick}>
        ☰
      </button>

      <h3>Dashboard</h3>

      <span>Welcome back ✨</span>
    </div>
  );
}

export default Topbar;

