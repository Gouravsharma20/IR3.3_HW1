import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import About from './Pages/About.jsx'
import Restaurants from './Pages/Restraunts.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import RestrauntData from './Pages/RestrauntData.jsx'

const router = createBrowserRouter([
  {path:"/",element:<App/>},
  {path:"/about",element:<About/>},
  {path:"/restaurants",element:<Restaurants/>},
  {path:"/readmore/:restroId",element:<RestrauntData/>}
  ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
