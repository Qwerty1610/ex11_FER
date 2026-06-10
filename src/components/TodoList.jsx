import { useState } from 'react'

function TodoList() {
  const [text, setText] = useState('')
  const [items, setItems] = useState([])

  const handleAdd = () => {
    const value = text.trim()
    if (value === '') return
    setItems((prev) => [...prev, value])
    setText('')
  }

  const handleDelete = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="exercise">
      <h2>1. To-do List</h2>
      <div className="row">
        <input
          type="text"
          value={text}
          placeholder="Enter an item"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button type="button" onClick={handleAdd}>
          Add List
        </button>
      </div>

      <h3>List of Items</h3>
      <ul className="item-list">
        {items.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button
              type="button"
              className="delete"
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
