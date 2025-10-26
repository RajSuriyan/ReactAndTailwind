
import type { Todo } from "../types/todo";
import TodoItem from "./component";
interface TodoListProps{
    elements:Todo[];
    onCompletedChange:(id:number,completed:boolean) => void;
    onDelete:(id:number) => void;
}
export function TodoList({elements,onCompletedChange,onDelete}:TodoListProps){
    const sortedTodos = elements.sort((a,b)=>{
        if (a.completed===b.completed){
            return b.id - a.id
        }
       return a.completed ? 1: -1;
    })
    return (
        <div>
      {sortedTodos.map((todo) => {
        return <div key={todo.id} className='text-lg'>
          <TodoItem key={todo.id}props={todo} onCompletedChange={onCompletedChange} onDelete={onDelete} />
        </div>
      })}

      </div>
    )
}