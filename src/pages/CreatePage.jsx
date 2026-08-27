

import { useState } from 'react'
import PageLabel from '../components/PageLabel'
import { useTodoContext } from '../context/TodoContext'
import { useNavigate } from 'react-router'

const CreatePage = () => {

  const {addTodo} = useTodoContext()

  const [todoTitle, setTodoTitle] = useState('')
  const [isSubmiting, setIsSubmiting] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const newTodo = {
        title: todoTitle.trim()
      }

      setIsSubmiting(true)
      await addTodo(newTodo)
      navigate("/")
    } catch (error) {
      console.log(error)
      setIsSubmiting(false)
    }
    
  }


  return (
    <div>
      <PageLabel label={"Create Page"} />
      <div className='mt-4'>
        <form onSubmit={handleSubmit} className='flex gap-3'>
          <input value={todoTitle} onChange={e => setTodoTitle(e.target.value)} className='border border-gray-400 rounded-md p-2 outline-none w-full transition focus:border-blue-500' placeholder='What should be done?' type="text" />
          <button disabled={!todoTitle.trim() || isSubmiting} className='w-[30%] disabled:bg-gray-300 disabled:cursor-not-allowed bg-green-600 rounded-md cursor-pointer shadow text-lg font-semibold text-white'>{isSubmiting ? "Submiting..." : "Add Todo"}</button>
        </form>
      </div>
    </div>
  )
}

export default CreatePage