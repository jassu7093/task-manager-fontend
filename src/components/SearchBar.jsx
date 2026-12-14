function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar" htmlFor="task-search">
      Search tasks
      <input
        id="task-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title"
      />
    </label>
  )
}

export default SearchBar
