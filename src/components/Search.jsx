function Search({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border p-[10px] rounded-[5px]"
    />
  )
}

export default Search