import { Link, useNavigate, useParams } from "react-router"
import PageLabel from "../components/PageLabel"
import { useEffect, useState } from "react"
import { useTodoContext } from "../context/TodoContext"
import { PUBLIC_PATH } from "../routes/paths"



const EditPage = () => {

  const { id } = useParams()
  const navigate = useNavigate()
  const {editTodo} = useTodoContext()

  const [todoTitle, setTodoTitle] = useState('')
  const [todo, setTodo] = useState(null)

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmiting, setIsSubmiting] = useState(false)


  useEffect(() => {
    const fetchTodo = async () => {

      setIsLoading(true)
      try {
        const response = await fetch(`http://localhost:3001/todos/${id}`)
        if (!response.ok) throw new Error("Failed to fetch Todo")

        const data = await response.json()
        setTodo(data)
        setTodoTitle(data.title)
      } catch (error) {
        console.log(error)
      }
      finally {
        setIsLoading(false)
      }
    }

    fetchTodo()
  }, [id])


  const handleSubmit = async (e) => {
    e.preventDefault()


    try {
      setIsSubmiting(true)
      await editTodo(id, todoTitle)
      navigate(PUBLIC_PATH.home)
    } catch (error) {
      console.log(error)
      setIsSubmiting(false)
    }

  }




  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <p className="text-sm text-zinc-400">Loading…</p>
      </div>
    );
  }


  // Todo not found
  if (!todo) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-zinc-500 mb-4">Todo not found.</p>
          <Link
            to="/"
            className="text-sm font-medium text-zinc-900 underline underline-offset-4"
          >
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageLabel label={"Edit Page"} />
      <div className='mt-4'>
        <form onSubmit={handleSubmit} className='flex gap-3'>
          <input value={todoTitle} onChange={e => setTodoTitle(e.target.value)} className='border border-gray-400 rounded-md p-2 outline-none w-full transition focus:border-blue-500' placeholder='Update todo title' type="text" />
          <button disabled={!todoTitle.trim() || isSubmiting} className='w-[30%] disabled:bg-gray-300 disabled:cursor-not-allowed bg-green-600 rounded-md cursor-pointer shadow text-lg font-semibold text-white'>{isSubmiting ? "Submiting..." : "Edit todo"}</button>
        </form>
      </div>
    </div>
  )
}

export default EditPage