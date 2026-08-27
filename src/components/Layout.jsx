


import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'

const Layout = () => {
    return (
        <div>
            <Header />
            <main className='container mx-auto my-8'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout