import { useContext , createContext } from "react";

export const TodoContext = createContext({
   todos : [
    {
         id:"1",
           title:"title msg",
         completed:false
    }
   ],
   addTodo: (todo) => {},
   removeTodo: (id) => {},
   updateTodo: (id,todo) => {},
   toggleComplete: (id) => {}

})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider