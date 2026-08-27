

import { Link } from 'react-router'
import { useTodoContext } from '../context/TodoContext'

const TodoCard = ({id, title}) => {

    const {deleteTodo} = useTodoContext()

    const handleDelete = async () => {
        try {
            await deleteTodo(id)
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className="border-2 border-dashed border-violet-500 p-2 rounded-md shadow flex items-center justify-between ">
            <p>{title}</p>
            <div className="flex gap-4">
                <Link to={`edit/${id}`} className="border px-2 py-1 rounded-md shadow border-blue-600 transition font-semibold hover:bg-blue-400">Edit</Link>
                <button onClick={handleDelete} className="border px-2 py-1 rounded-md shadow border-red-600 cursor-pointer transition font-semibold hover:bg-red-400">Del</button>
            </div>
        </div>
    )
}

export default TodoCard