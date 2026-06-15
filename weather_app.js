const input=document.querySelector("input");
const searchBtn=document.querySelector(".search-img");

function searchWeather(){
    const city=input.value;
    getWeather(city);
}
searchBtn.addEventListener("click",searchWeather);
input.addEventListener("keydown",(event)=>{
    if(event.key==="Enter"){
        searchWeather();
    }
});

//Filling up the fields
const temperature = document.querySelector(".temperature");

const city_ = document.querySelector(".city");

const description = document.querySelector(".description");

const humidity = document.querySelector(".humidity-details span:first-child");

const wind = document.querySelector(".wind .detail-text span:first-child");

const pressure = document.querySelector(".pressure .detail-text span:first-child");

const visibility = document.querySelector(".visibility .detail-text span:first-child");

const feelsLike = document.querySelector(".feels-like .detail-text span:first-child");

const aqi = document.querySelector(".aqi .detail-text span:first-child");

const apikey="6bc565670bb59422228e03e2d962c13d";

function to_celcius(temp_in_K){
    return (temp_in_K-273.15);
}
async function getWeather(city){
    try{

        const response=await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`);
        const weather_data=await response.json();
        
        const response_2=await fetch(
            `http://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${weather_data.coord.lat}&lon=${weather_data.coord.lon}&appid=${apikey}`
        )
        const air_pollution_data=await response_2.json();

        temperature.innerHTML=`${Math.round(to_celcius(weather_data.main.temp))}°C`;
        city_.innerHTML=city.toUpperCase();
        description.innerHTML=`${weather_data.weather[0].description}`
        humidity.innerHTML=`${weather_data.main.humidity}%`;
        wind.innerHTML=`${weather_data.wind.speed}km/h`;
        pressure.innerHTML=`${weather_data.main.pressure}mb`
        visibility.innerHTML=`${weather_data.visibility/1000}km`
        feelsLike.innerHTML=`${Math.round(to_celcius(weather_data.main.feels_like))}`;
        aqi.innerHTML=`${air_pollution_data.list[0].main.aqi}`;
    }
    catch(err){
        alert("Enter Valid City"+err);
    }
}
