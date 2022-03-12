import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
function EditUser(){

    const params = useParams()

    //HOOKS
    const[name, setName]=useState('')
    const[email, setEmail]=useState('')
    const[phoneNumber, setphoneNumber]=useState('')

    useEffect (() => {
     axios.post('http://localhost:3006/api/user/getuserdata', {_id:params._id}).then(res => {
         console.log(res.data[0])
         const userdata = res.data[0]
         setName(userdata.name)
         setEmail(userdata.email)
         setphoneNumber(userdata.setphoneNumber)
         
     })
    },[])

    //UpdateUser
    function EditUser(){
    //New object
    const UpdateUser = {
        name: name,
            email: email,
            phoneNumber: phoneNumber,
            _id: params._id
    }

    //Request from axios
    axios.post('http://localhost:3006/api/user/updateuser', UpdateUser)
    .then(res => {
        alert(res.data)
        console.log(res.data)
    })
    .then(err => {console.log(err)})

    }

    return(
        <div className='container'>
        <div className='row'>
            
            <h2 className="mt-4">Edit User</h2>
        </div>
        <div className="row">
            <div className='col-sm-6 offset-3'>
                <div className='mb-3'> 
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" value={name} onChange={(e) => {setName(e
                .target.value)}}></input>
                 </div>

                 <div className='mb-3'> 
                <label htmlFor='email' className='form-label'>email</label>
                <input type='email' className='form-control'value={email} onChange={(e) => {setEmail(e
                .target.value)}}></input>
                 </div>

                 <div className='mb-3'> 
                <label htmlFor='Phone Number' className='form-label'>Phone Number</label>
                <input type='Phone Number' className='form-control'value={phoneNumber} onChange={(e) => {setphoneNumber(e
                .target.value)}}></input>
                 </div>
                 <button on onClick={EditUser} className="btn btn-succes">EditUser</button>


            </div>
        </div>
        
        </div>

    )
}
export default EditUser