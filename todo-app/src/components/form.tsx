import { useState } from "react";
interface AddTodoFormProps{
    addElement : (title:string) => void;
}
export default function TodoForm({addElement}:AddTodoFormProps){
    const [input,setInput] = useState("")
    
    function handleSubmit(e:React.FormEventHandler<HTMLFormElement>){
        e.preventDefault();
        if (!input.trim()){
            return;
        }

        addElement(input);
        setInput("");
        
    }
    return (
        <form className="flex" onSubmit={handleSubmit}>
            <label className="px-2  justify-start">Enter To's :</label>
            <input type="text"  placeholder="Type Todos" className=" bg-gray-300 p-1 rounded-s-md grow border border-gray-100" value={input} onChange={(e) => {setInput(e.target.value)}}/>
            <button type="submit" className="w-16 rounded-e-md border border-gray-500 bg-slate-900 text-white hover:bg-slate-700">Add</button>
        </form>
    )
}