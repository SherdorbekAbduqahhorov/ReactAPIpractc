import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Navbar />
    },
    {
      path: '/about', 
      element: <About />
    },
    {
      path:'/connect',
      element:<Contact/>
    }
  ])

  return <RouterProvider router={router} />
}

export default App
