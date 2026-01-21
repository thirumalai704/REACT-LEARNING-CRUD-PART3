import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './Layout'
import Users from './Users'
import CreateUser from './CreateUser'
import EditUser from './EditUser'

const App = () => {

  let createrouter =  createBrowserRouter(

              [
                {
                  path : "/",
                  element : <Layout/>,
                  children : [
                    {
                      path : "/createuser",
                      element : <CreateUser/>
                    },
                     {
                      path : "/edituser/:id",
                      element : <EditUser/>
                    },
                     {
                      path : "/users",
                      element : <Users/>
                    },
                   
                  ]
                }
              ]

  )

  return (
    <RouterProvider router={createrouter}>

    </RouterProvider>
  )
}

export default App