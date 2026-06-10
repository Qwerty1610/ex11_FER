import { useState } from 'react'

const ITEMS = ['React', 'NodeJs', 'MongoDB', 'Express', 'Angular', 'VueJs']

function SearchFilter() {
  const [search, setSearch] = useState('')

  const filtered = ITEMS.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="exercise">
      <h2>3. Search Filter</h2>
      <div className="row">
        <label htmlFor="search">Search:</label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ul className="item-list centered">
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default SearchFilter
