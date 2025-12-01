import axios from 'axios'
import { useEffect, useState } from 'react'
// import '../App.css';

const Weather = ({query}) => {

  const URI = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f33a484cf794d08d0148764789aaba32";
  // const query ="pune";
  const [data, setdata] = useState(null);
  useEffect(()=>{
    (async()=>{
       try
       {
          const response =  await axios(URI, {params :{
            q:query,
            APPID: API_KEY,
            units: 'metric',
          }});
          console.log(response.data);
          setdata(response.data);
       }catch (err){
        console.error(err);
       }
    })()
  },[query]);
  return (
    <div className='container'>
      {
        (data && data.coord)?(
        <div key={data.weather.id}>
        <h1>Name : {data.name} </h1>
        <h1>Location: lat- {data.coord.lat}</h1>
        <h1>Location: lon - {data.coord.lon}</h1>
        <h1>Main : {data.weather[0].main}</h1>
        <h1>Description : {data.weather[0].description}</h1>
        </div>
      ):(
        <p>not loading the data</p>
      )
      }
    </div>
  )
}

export default Weather
