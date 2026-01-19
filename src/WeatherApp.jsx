import SearchBox from "./searchBox";
import InfoBox from "./infoBox";
import { useState } from "react";


export default function WeatherApp (){
    const  [weatherInfo, setweatherInfo] = useState({
        city: "Delhi",
        feelslike: 24.85,
        temp: 25.05,
        tempMin: 22.87,
        tempMax: 26.88,
        humidity: 47,
        weather: "haze",
    })

    let updateweather = (newInfo)=>{
        setweatherInfo(newInfo);
    }
    return(
    <div style={{textAlign: "center"}}>
        <h2>WeatherApp</h2>
        <SearchBox updateweather={updateweather}/>
        <InfoBox info={weatherInfo}/>
        </div>)
}