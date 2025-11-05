import { useState } from 'react'

export default function TodoApp() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const [editId, setEditId] = useState(null);
  const [editText,setEditText] = useState('')


    const filtered = todos .filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  function addTodo(e) {
    e.preventDefault()
    if (!text.trim()) return
    const newTodo = { id: Date.now(), text, done: false }
    setTodos((prev) => [...prev, newTodo])
    setText('')
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }


  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

   function editTodo(id, newText){ 
    setTodos((prev)=>
        prev.map((t) => (t.id === id ? {...t , text: newText} : t ))
    ) 
    setEditId(null) ;
  }

  

  return (
    <div className='max-w-100 mx-auto bg-gray-200 p-4'>
      <h2 className='my-2 text-center' >📝 Todo App</h2>

      <form onSubmit={addTodo} className='flex gap-2 my-2 justify-center'>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="تسک جدید..."
          className='flex-1 p-1 max-w-50 border'
        />
        <button>افزودن</button>
      </form>

      <div className='flex justify-center gap-x-3 my-4'>
        <button  className='mx-2' onClick={() => setFilter('all')}>همه</button>
        <button onClick={() => setFilter('active')}>فعال</button>
        <button onClick={() => setFilter('done')}>انجام‌شده</button>
      </div>

      <ul className=''>
        {filtered.map((t) => (
          <li key={t.id} className='flex items-center gap-2 my-2'>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
            />
            {
                editId === t.id ?(
                    <input type='text' value={editText} onChange={(e) =>{
                        setEditText(e.target.value)
                    }}
                    onKeyDown={(e) =>{
                        if (e.key === "Enter") editTodo(t.id, editText)
                    }}
                    autoFocus className='p-1 border rounded'
                    />
                ) : (
                <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>
              {t.text}
            </span> 
        )}
            
            <button onClick={() => deleteTodo(t.id)}>❌</button>
            <button className='' onClick={() =>{
                setEditId(t.id)
                setEditText(t.text)
            }} > ✏ </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
