import React, { useState } from 'react'
import Weather from './api/Weather'
import './App.css';

const App = () => {

  const [loc, setloc] = useState("");
  const [query, setquery] = useState("");
  const trigger = (e) =>{
    
    if(e.code == "Enter"){
        setquery(loc);
        setloc("");
    }
  }
  return (
    <div>
      <h3>let's go just build an progressive web app let's go samu</h3>
      <div>
        <input type="text" placeholder='enter location' onChange={(e)=>{
          setloc(e.target.value);
        }}  
        onKeyDown={(e)=>{trigger(e)}}
        />
      </div>

      {
         (query &&  <Weather query ={query}></Weather>)
      }
    </div>
  )
}

export default App
