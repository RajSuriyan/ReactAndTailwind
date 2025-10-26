import { Trash2 } from "lucide-react";
import type { Todo } from "../types/todo";


export interface TodoItemProps{
    props:Todo;
    onCompletedChange: (id:number,completed:boolean) => void;
    onDelete:(id:number) => void;
}
export default function TodoItem({props,onCompletedChange,onDelete}:TodoItemProps){
    return  (
        <div className="flex items-center gap-1">
            <label className="flex items-center gap-2 border rounded-md p-2 border-gray-300 justify-start grow">
            <input type="checkbox" className="scale-152" onChange={(e) => {onCompletedChange(props.id,e.target.checked)} }checked={props.completed}></input>
            <span key={props.id} className={ props.completed ? "line-through text-gray-400" :"" }>{props.title}</span>
            </label>
            <button className="p-2" onClick={()=>{onDelete(props.id)}}><Trash2 size={30} className="text-gray-500 transition duration-150 active:scale-90"></Trash2></button>
        </div>
    )
}