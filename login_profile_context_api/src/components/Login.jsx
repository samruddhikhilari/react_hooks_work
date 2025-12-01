import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext';

const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const {data , setData }= useContext(UserContext);

  const set = ()=>{
    setData({username,password});  
    
  }
  return (
    <div>
      Username :<input type="text" placeholder='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
      Password : <input type="text" placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={set}>Submit</button>
    </div>
  )
}

export default Login
