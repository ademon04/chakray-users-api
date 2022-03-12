import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function IndividualUser({ user }) {


//Delete User
function deleteuser(_Id){
  axios.post('http://localhost:3006/api/user/deleteuser', {_id: _Id}).then(res => {
    console.log(res.data)
   alert(res.data)
    }).catch(err =>{
      console.log(err)
    })
}

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-sm-6 offset-3'>
          <ul className='list-group'>
            <li className='list-group-item'>{user._id}</li>
            <li className='list-group-item'>{user.name}</li>
            <li className='list-group-item'>{user.email}</li>
            <li className='list-group-item'>{user.phone}</li>
          </ul>
          <Link to={`/edituser/${user._id}`}>
            <li className='btn btn-success'>Edit</li>
          </Link>
          &nbsp;
          <button className='btn btn-danger'onClick={()=>{deleteuser(user._id)}}>Delete</button>
          <hr className='mt-4'></hr>
        </div>
      </div>
    </div>
  );
}
export default IndividualUser;
