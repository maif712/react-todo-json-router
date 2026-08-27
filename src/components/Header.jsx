

import { Link, NavLink } from 'react-router'
import { PUBLIC_PATH } from '../routes/paths'

const Header = () => {
  return (
    
    <header className='bg-cyan-900 text-white shadow'>
        <div className='container mx-auto flex justify-between py-4'>
            <div>
                <NavLink to={PUBLIC_PATH.home} className='text-xl font-semibold'>Todo App</NavLink>
            </div>
            <nav className='flex gap-3'>
                <NavLink className='font-semibold text-lg transition hover:text-amber-500' to={PUBLIC_PATH.home}>Home</NavLink>
                <NavLink className='font-semibold text-lg transition hover:text-amber-500' to={PUBLIC_PATH.createTodo}>Create todo</NavLink>
            </nav>
        </div>
    </header>
  )
}

export default Header