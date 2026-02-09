import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import RootLayout from './layout/RootLayout'
import ContactInfo from './components/ContactInfo'
import ContactForm from './components/ContactForm'
import ContactLayout from './layout/ContactLayout'
import NotFound from './components/NotFound'
import JobsLayout from './layout/JobsLayout'
import Jobs from './pages/Jobs'
import JobDetails from './components/JobDetails'

const App = () => {

  const router = createBrowserRouter(                       //Creates a router that uses browser history (clean URLs)
    createRoutesFromElements(                               //Converts your <Route> JSX elements into a route configuration
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='products' element={<Products />} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<ContactLayout />}>
          <Route path='info' element={<ContactInfo />} />
          <Route path='form' element={<ContactForm />} />
        </Route>
        <Route path='jobs' element={<JobsLayout/>}>
            <Route index element={<Jobs/>}/>
            <Route path=':id' element={<JobDetails/>}/>
        </Route>
        <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )

  return <RouterProvider router={router}/>
}

export default App
