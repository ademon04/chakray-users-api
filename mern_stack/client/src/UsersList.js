import axios from 'axios';
import React, { useEffect, useState } from 'react';
import IndividualUser from './IndividualUser';
function UsersList() {
  const [userdata, setuserdata] = useState([
    {
      _id: '1234123123123',
      email: 'elchuy@gmail.com',
      phone: '23423423423',
      name: 'chuy',
    },
  ]);

  // useEffect(() => {
  //    axios.get('http://localhost:3006/api/user/getuser').then(res =>{
  //        console.log(res.data)
  //        setuserdata(res.data)
  //    }).catch(err =>{
  //        console.log(err)
  //    })

  // },[])

  //map user
  const userlist = userdata.map((user) => {
    return (
      <div>
        <IndividualUser user={user} />
      </div>
    );
  });

  return (
    <div>
      <h2>UsersList</h2>
      {userlist}
    </div>
  );
}
export default UsersList;
