import axios from 'axios'
import  { useEffect, useState } from 'react'
import { GrEdit } from "react-icons/gr";
import { FaDeleteLeft } from "react-icons/fa6";
import { Link, NavLink } from 'react-router-dom';

const Users = () => {
    let [ user , setUser ] = useState([]) 

    async function getData() {
        let response = await axios.get("http://localhost:4000/student")
        console.log(response)
        console.log(response.data)
        setUser(response.data)
    }

    useEffect( ()=>{
     getData()
    } , [] )

    let handleDelete = (id)=>{
          axios.delete(`http://localhost:4000/student/${id}`)
         .then(
          (response)=>{
             console.log(response);
             console.log(response.data);
             getData()
             
          }
         )
           
    }
  return (
    <>
    <h2>Users</h2>
    <table>
        <thead>
            <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Update</th>
            <th>Delete</th>
            </tr>
        </thead>
        <tbody>
             {
        user.map( (value, index)=>{
              return (
                <tr key={value.id}>
                    <td>{value.fname}</td>
                    <td>{value.email}</td>
                    <td> <Link to={`/edituser/${value.id}`}><GrEdit/></Link></td>
                    <td onClick={()=>handleDelete(value.id)} ><FaDeleteLeft/></td>
                </tr>
              )
        } )
       }
        </tbody>
      
    </table>
    </>
  )
}

export default Users