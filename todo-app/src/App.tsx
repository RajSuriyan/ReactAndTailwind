import { useState } from 'react'
import './App.css'
import { } from "./data/todos.ts"

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex- bg-red-300 h-screen'> 

      <h1 className='font-bold text-3xl text-center'>Todos</h1>

    </main>
  )
}

export default App
