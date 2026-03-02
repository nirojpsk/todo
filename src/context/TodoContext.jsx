import { createContext, useContext, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {

    const [todos, setTodos] = useState([]);

    // to add new todos

    const addTodo = (date, activity) => {
        const newTodo = {
            id: Date.now(),
            date,
            activity,

        };
        setTodos((prev) => [...prev, newTodo]);
    };

    //To delete existing todo

    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    }

    return (
        <TodoContext.Provider value={{ todos, addTodo, deleteTodo }}>
            {children}
        </TodoContext.Provider>

    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTodo = () => useContext(TodoContext);