import React, { useState, useEffect } from 'react'
import uniquid from 'uniquid'
import axios from 'axios'
function AddUser(){


    //Hooks
    const[name, setName]=useState('')
    const[email, setEmail]=useState('')
    const[phoneNumber, setphoneNumber]=useState('')
    const[userlist, setUserList]=useState([])
    useEffect(() => {
getUser()
    },[]);
    function AddUser(){
        var User = {
            name: name,
            email: email,
            phoneNumber: phoneNumber,
            IdUser: uniquid(),
         }
         console.log(User)

         axios.post('http://localhost:3006/api/user/adduser', User)
         .then(res => {
             alert(res.data)
         })
         .then(err => {console.log(err)})
  }

function getUser(){
    axios.get('http://localhost:3006/api/user/getuser')
    .then(res => {
        console.log(res.data)
  setUserList(res.data)

    })
    .then(err => {console.log(err)})  
}


    return(
        <div className='container'>
            <div className='row'>
                
                <h2 className="mt-4">Create A New User</h2>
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
                     <button on onClick={AddUser} className="btn btn-succes">AddUser</button>

  
                </div>
            </div>
            
            </div>

    )
}
export default AddUser;