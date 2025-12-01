import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

const Profile = () => {

  const {data, setData} = useContext(UserContext);
  console.log(data);
  // console.log(username + " : "+password);
  
  return (
    <div>
      <h1>Your name is :{data.username}</h1>
      <h1>Your pwd is :{data.password}</h1>
    </div>
  )
}

export default Profile
