import PageLabel from "../components/PageLabel"
import TodoCard from "../components/TodoCard"
import {useTodoContext} from "../context/TodoContext"

const HomePage = () => {


  const {todos, isTodosLoading} = useTodoContext()


  if(isTodosLoading) return <p className="bg-stone-300 w-max mx-auto px-4 py-2 shadow rounded-md uppercase font-bold">Loading...</p>


  return (
    <div>
      <PageLabel label={"Todo List"} />
      {todos.length === 0 && <p className="w-max mx-auto bg-gray-200 px-4 py-1 rounded-md shadow text-xl">Not todo yet, Add one!</p> }
      <div className="grid grid-cols-2 gap-2">
        {
          todos.map(todo => {
            return (
              <TodoCard key={todo.id} {...todo} />
            )
          })
        }
      </div>
    </div>
  )
}

export default HomePage