export default function Navbar({ darkMode, setDarkMode, search, setSearch }) {
  return (
    <div className="navbar">
      <h2>📝 Keep</h2>

      <input
        className="search"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </button>
    </div>
  );
}