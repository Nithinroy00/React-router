import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'  //<Outlet /> acts like a window in your layout where each child page will appear depending on the route.

const RootLayout = () => {
    return (
        <div>
            <Navbar />
            <div className="container">
            <Outlet />
            </div>
        </div>
    )
}

export default RootLayout