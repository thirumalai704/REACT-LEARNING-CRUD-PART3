import React from 'react'
import {Link, Outlet} from 'react-router-dom'

import {Toaster} from 'react-hot-toast'
const Layout = () => {
  return (
    <>
    <Toaster position='top-right'/>
    <h2>Crud Opration</h2>
    <ul>
        <li>
            <Link to={"createuser"}>Create user</Link>
        </li>
        <li>
            <Link to={"users"}>Users</Link>
        </li>
    </ul>
    <Outlet/>
    </>
  )
}

export default Layout