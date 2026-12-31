async function getWeather(){
const city=document. getElementById("city"). value. trim();
const msg=document. getElementById ("message");
if(!city){
msg. innerText="Enter a city name!";
return;
}
msg. innerText="Loading....";
try{
const geo=await fetch("https://geocoding-api.open-meteo.com/v1/search? name="+encodeURIComponent(city)+"&count=1");
const loc=avait geo.json();
if(!loc.result){
msg.innerText="City not found!";
return;
}
const p=loc. result[0];
const res-await fetch("https://api.open-meteo.com/v1/forecast? latitude="+p. latitude+"&longitude="p. longitude+'&current=temperature-2m, relative-humidity_2m, wind_speed_com, weather_code");
const data= await res. json();
const w=data. current;
document. getElementById("place"). innerText=p. name;
document. getElementById("temp"). innerText=w. temperature_2m+" °c ";
document. getElementById("humidity"). innerText="Humidity:"+w. relative_humidity_2m+"%";
document. getElementById("wind"). innerText="Wind:"+w. wind_speed_10m+"km/h"
const codes={
0:["Clear Sky", "☀️"],
1:["Mostly clear","🌤️"],
2:["Partly cloudly","🌥️"],
3:["Cloudy","☁️"],
4:["Foggy","🌫️"],
5:["Rainy","🌧️"],
6:["Rainy","🌧️"],
7:["Heavy Rain","⛈️"],
8:["Rain Showers","🌦️"],
9:["Thunderstorm","⛈️"],
};
const result=codes[w. weather_code]||["Weather Update","🌥️"];
document. getElementById ("condition"). innerText=result[0];
document. getElementById ("icon"). innerText=rseult[1];
msg. innerText="Weather updated successfully!";
}
catch(error){
msg. innerText="check your internet condition!";
}
}
