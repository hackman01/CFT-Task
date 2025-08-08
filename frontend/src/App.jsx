import Signin from './Pages/Signin'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Signup from './Pages/Signup'
import Reset from './Pages/Reset'
import ForgotPassword from './Pages/ForgotPassword'
import { Toaster } from 'react-hot-toast'
function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Signin/>,
    },
    {
      path: "/signup",
      element: <Signup/>,
    },
    {
      path: "/dashboard/:first_name",
      element: <Dashboard/>,
    },
    {
      path: "/reset-password/:token",
      element: <Reset/>,
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword/>,
    },
  ])

  return (
    <div className="app">
    <RouterProvider router={router} />
    <Toaster />
    </div>
  )
}

export default App
