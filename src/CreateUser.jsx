import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const CreateUser = () => {


    let [state , setState]  = useState({
        fname : "",
        email : ""
    })

    let {fname , email} = state

    let handleChange = (e)=>{
        let {name , value} =  e.target
        setState({...state , [name] : value } )
    }

    let navigate = useNavigate()
    let handleSubmit = (e)=>{
        e.preventDefault()
        let payload = {fname , email}
        axios.post("http://localhost:4000/student",payload)
        navigate("/users")
        toast.success("data submitted successfully")
    }

  return (
    <>
    <form onSubmit={handleSubmit}>

        <label>fname : </label>

             <input onChange={handleChange} type="text" name='fname' value={fname} /> <br /> <br />

        <label>email : </label>

             <input onChange={handleChange} type="email" name='email' value={email} />

        <br/>
        <br/>
        <button>create user</button>
    </form>
    </>
  )
}

export default CreateUser