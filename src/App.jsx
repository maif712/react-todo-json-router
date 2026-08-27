import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import EditPage from './pages/EditPage'
import NotFound from './pages/NotFound'
import { PUBLIC_PATH } from './routes/paths'
import Layout from './components/Layout'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path={PUBLIC_PATH.home} element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path={PUBLIC_PATH.createTodo} element={<CreatePage />} />
          <Route path={PUBLIC_PATH.editTodo} element={<EditPage />} />
          <Route path={PUBLIC_PATH.notFound} element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App