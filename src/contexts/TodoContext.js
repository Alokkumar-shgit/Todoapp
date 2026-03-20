import { createContext,useContext } from "react";


export const TodoContext = createContext({
    todos: [{
        id:1,
        todo:"Todo msg",
        completed:false,
    }
],
//In the Previous code we had also add the functions to add, delete and toggle todos but now we are going to manage that in the reducer.
//Methods to manipulate the todos
addTodo: (todo) => {},
updateTodo: (id,todo) => {},
deleteTodo: (id) => {},
toggleComplete: (id) => {},

});


// When we are using useContext we have to create a custom hook to define which context we are using. 
// export const useTodoContext = () => useContext(TodoContext);

export const useTodoContext = () => {
    return useContext(TodoContext);
}

// Now we can use this custom hook in any component to access the TodoContext values.
export const TodoProvider = TodoContext.Provider;
   