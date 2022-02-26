
import axios from 'axios'
import React, {useEffect, useState} from 'react'
import IndividualUser from './IndividualUser'
function UsersList(){

    const[usersdata, setuserdata]=useState([])
     
    useEffect(() => {
       axios.get('api/user/getuser').then(res =>{
           console.log(res)
       }).catch(err =>{
           console.log(err)
       })
                                
    },[])  
 


    return(
        <div>
            <h2>UsersList</h2>
            <IndividualUser/>
        </div>
    )
}
export default UsersList