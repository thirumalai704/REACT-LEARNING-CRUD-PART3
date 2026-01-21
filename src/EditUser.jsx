import React, { useState , useEffect } from 'react'
import axios from 'axios'
import { useParams , useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast'

const Edituser = () => {

  let [state , setState] = useState({
    fname : "",
    email : ""
  })
  let {fname , email} = state 

  let handleChange = (e)=>{
    let {name , value} = e.target 
    setState({...state , [name]:value})
  }

  let paramater = useParams() 
  console.log(paramater); //{id : '2'}
  let {id} = paramater  //id of data to be updated

  let navigator = useNavigate()

  useEffect(()=>{
     axios.get(`http://localhost:4000/student/${id}`)
     .then((response)=>{
        console.log(response.data); //{fname:"sravani", email:"srv@gmail.com", id:'2'}
        setState(response.data)   
     })
  },[])

  
    let handleSubmit = (e)=>{
      e.preventDefault()
      let payload = state //data to be updated 
      axios.put(`http://localhost:4000/student/${id}` , payload)
      navigator("/users")
      toast.success("Data updated successfully!")
    }

  return (
        <>
      <h2>Edituser</h2>
      <form onSubmit={handleSubmit}>
        <label>Firstname</label>
        <input
          type="text"
          name="fname"
          value={fname}
          onChange={handleChange}
        />
        <br />
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
        />
        <br />
        <button>Edituser</button>
      </form>
    </>
  )
}

export default Edituser