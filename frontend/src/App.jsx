
import './App.css'
import About from './pages/About'
import Findmore from './pages/Findmore'
import Home from './pages/Home'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import RootLayout from './layout/RootLayout'



function App() {
  
  const router = createBrowserRouter(
      createRoutesFromElements(
        <Route path='/' element={<RootLayout/>}>

          <Route index element={<Home />} />

            <Route path='findmore' element={<Findmore />} />

          <Route path='about' element={<About />} />
        
        </Route>
        
      )
  )

  return <RouterProvider router={router}/>
        
}

export default App
