import { useState } from 'react';
import './App.css';
import TodoForm from './components/form';
import { TodoList } from './components/TodoList';
import { dummydata } from './data/todos';
import type { Todo } from './types/todo';

function App() {
  const [todos,setTodos] = useState(dummydata);

  function setTodoCompleted(id:number,completed:boolean){
      setTodos((prevTodos:Todo[])=>(
          prevTodos.map(todo => 
          (todo.id=== id ? {...todo,completed} : todo)
        )
      ))
  }
  function addElementTodo(s:string){
    setTodos((prevTodos:Todo[])=>{
      return [{
        id: prevTodos.length + 1,
        title:s,
        completed:false
      },...prevTodos]
    })
  }
  function onDelete(id:number){
    setTodos((prevTodos:Todo[])=>{
      return prevTodos.filter((todo)=>(todo.id!==id));
    })
  }
  return (
    <main className='py-10 h-screen bg-amber-300 space-y-5'> 
    <h1 className='font-bold text-3xl text-center font-sans'> To Dos</h1>
    <div className='max-w-lg mx-auto bg-slate-100 rounded-md p-5'>
      <div className='space-y-2'>
        <TodoForm addElement={addElementTodo}/>
        <TodoList elements={todos} onCompletedChange={setTodoCompleted} onDelete={onDelete}/>
      </div>
    </div>

    </main>
  )
}

export default App
