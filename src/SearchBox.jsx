import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox (updateweather){
    let [city, setcity] = useState("");
    let [error, seterror] = useState(false);
    const API_URl = "https://api.openweathermap.org/data/2.5/weather";
    const API_key = "f28341495a3785d96796f90ac482c8e6"; 
    let getWeatherInfo = async ()=>{
        try {
            let response = await fetch(`${API_URl}?q=${city}&appid=${API_key}`);
            if (!response.ok) {
                console.error("HTTP error", response.status);
                seterror(true);
                return;
            }
            let jsonresponse = await response.json();
            if (!jsonresponse.main) {
                console.error("Invalid response", jsonresponse);
                seterror(true);
                return;
            }
            seterror(false);
            let result = {
                city: city,
                temp: jsonresponse.main.temp,
                tempmin: jsonresponse.main.temp_min,
                tempmax: jsonresponse.main.temp_max,
                humidity: jsonresponse.main.humidity,
                feel_like: jsonresponse.main.feels_like,
                weather: jsonresponse.weather[0].description,
            };
            console.log(result);
            updateweather(result);
        } catch (err) {
            console.error(err);
            seterror(true);
        }
    }

    let handlechange = (evt)=>{
        setcity(evt.target.value);
    }

    let handlesubmit = (evt)=>{
        evt.preventDefault();
        console.log(city);
        getWeatherInfo();
        setcity("");
    }

    return(
        <div className='SearchBox'>
            <h3>Search for the weather</h3>
            <form onSubmit={handlesubmit}>
                <TextField id="outlined-basic" label="City" variant="outlined" required value={city} onChange={handlechange}/>
                <br/><br/>
                <Button variant="contained" type="submit">
                    Search
                </Button>
                {error && <p>This no weather in your place</p>}
            </form>
        </div>
    )
}