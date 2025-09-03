import type { ITodo } from '../shared/types'
import { useState, type ChangeEvent } from 'react'

type TodoPropsType = {
  todo: ITodo
  handleChangeIsDone: (id: number) => void
  handleRemove: (id: number) => void
  handleEdit: (id: number, changedTitle: string) => void
}

const Todo = ({ todo, handleChangeIsDone, handleRemove, handleEdit }: TodoPropsType) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.title)

  const handleSave = () => {
    if (editText.trim()) {
      handleEdit(todo.id, editText.trim())
      setIsEditing(false)
    }
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => handleChangeIsDone(todo.id)}
      />

      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            autoFocus
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span>{todo.title}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button> {/* 👈 HERE */}
        </>
      )}

      <button onClick={() => handleRemove(todo.id)}>X</button>
    </li>
  )
}

export default Todo