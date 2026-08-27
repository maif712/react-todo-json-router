import { createContext, useContext, useEffect, useState } from "react";


const API_URL = "http://localhost:3001/todos"


const TodoContext = createContext(undefined)


export const TodoContextProvider = ({ children }) => {


    const [todos, setTodos] = useState([])
    const [isTodosLoading, setIsTodosLoading] = useState(true)


    const getData = async () => {
        setIsTodosLoading(true)
        try {
            const response = await fetch(API_URL)
            if(!response.ok) throw new Error("Failed to fetch Data")
            const data = await response.json()
            setTodos(data)
        } catch (error) {
            console.log(error)
        }
        finally {
            setIsTodosLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [])



    const addTodo = async (todo) => {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(todo)
        })

        if(!response.ok) throw new Error("Failed to add new todo")
        const newTodo = await response.json()

        setTodos(prev => [...prev, newTodo])
        return newTodo
    }


    const deleteTodo = async (id) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
        if(!response.ok) throw new Error("Failed to delete todo")
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    const editTodo = async (id, title) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({title})
        })
        if(!response.ok) throw new Error("Failed to update todo")
        const updatedTodo = await response.json()
        setTodos(prev => prev.map(todo => todo.id === id ? updatedTodo : todo))
        return updatedTodo
    }

    const values = {
        todos,
        isTodosLoading,
        addTodo,
        deleteTodo,
        editTodo
    }

    return <TodoContext value={values}>{children}</TodoContext>
}


export const useTodoContext = () => useContext(TodoContext)