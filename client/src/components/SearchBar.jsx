export default function SearchBar({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="search-input-wrap">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="text"
        className="form-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}
