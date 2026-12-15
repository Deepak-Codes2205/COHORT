import React from 'react'
import { Routes, Route, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import Courses from './pages/Courses'
import Koder from './pages/Koder'
import Ai from './pages/Ai'
import AllCourses from './pages/AllCourses'
import Footer from './components/Footer'


const App = () => {

//   const router = createBrowserRouter([
//     {
//       path: '/',
//       element: <Home />
//     },
//     {
//       path: '/about',
//       element: <About />
//     },
//     { 
//       path: '/courses',
//       element: <Courses />,
//       children: [
//        {
//          path: 'Koder',
//          element: <Koder />
//        },
//        {
//          path: 'Ai',
//          element: <Ai />
//        }
//       ]
//     }
//   ]);

//   Write this in the return statement of the App component to render the router:
// <RouterProvider router={router} />
// and in main.jsx remove the BrowserRouter and just render <App /> inside StrictMode.


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />

        <Route path='/courses' element={<Courses />} >
          <Route path='/courses' element={<AllCourses />} />
          <Route path='/courses/koder' element={<Koder />} />
          <Route path='/courses/ai' element={<Ai />} />
        </Route>

      </Routes>
      <Footer />
    </div>
  )
}

export default App


