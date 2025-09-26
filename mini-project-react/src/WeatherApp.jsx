import { useState } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo ] = useState({
        city: "Patna",
        feelslike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze", 
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);

    };
    return(
        <div style={{textAlign: "center", backgroundColor: "aquamarine"}}>
            <h2>Weather App by Prince</h2>
            <SearchBox updateInfo = {updateInfo}/>
            <InfoBox info = {weatherInfo}/>
        </div>
    )
}