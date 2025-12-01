import React from 'react'
import "./app.css";
import Login from './components/Login';
import Profile from './components/Profile';

const App = () => {
  return (
    <div>
      <h1 className='font-bold text-blue'>Login here...</h1>
      <Login></Login>
      <Profile></Profile>
    </div>
  )
}

export default App
