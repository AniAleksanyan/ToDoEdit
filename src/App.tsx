import { useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import type { ITodo } from './shared/types'
import Todo from './components/Todo'

function App() {
  const [text, setText] = useState<string>('')
  const [todos, setTodos] = useState<ITodo[]>([])

  const changeText = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (text.trim()) {

      setTodos((prev) => [
        {
          id: Date.now(),
          title: text,
          isDone: false
        }
        , ...prev]
      )

      setText('')
    }
  }


  const handleRemove = (id : number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }
  
  
  const handleChangeIsDone = (id : number) => {
    setTodos(todos.map((todo) => todo.id === id 
    ? {...todo, isDone : !todo.isDone} : todo))
  }

  const handleEdit = (id: number, changedTitle: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: changedTitle } : todo
      )
    )
  }
  
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={changeText} />
        <button type='submit'>+</button>
      </form>
      
      <>
      {
        todos.map((todo) => {
          return (
            < Todo 
              key={todo.id} 
              todo={todo} 
              handleRemove={handleRemove}
              handleChangeIsDone={handleChangeIsDone}
              handleEdit={handleEdit}
              />
          )
        })
      }
      </>
    </>
  )
}

export default App
