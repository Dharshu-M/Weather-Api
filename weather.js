// function getWeather(city) {
//   return new Promise((resolve, reject) => {
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=f05795a140b11fb281eda766736c13ac&units=metric`;

//     fetch(url)
//       .then(response => {

//         return response.json();
//       })
//       .then(data => {
//         resolve(data);
//       })
//       .catch(error => {
//         reject(error);
//       });
//   });
// }

// getWeather("Madurai")
//   .then(data => {
//     console.log(data);
//     console.log(`Weather in ${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`);
//   })
//   .catch(error => {
//     console.error("Failed to fetch weather:", error);
//   });

// async function Getweather(city){
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=f05795a140b11fb281eda766736c13ac&units=metric`;
//     let weather= await fetch(url)
//     let data= await weather.json()
//     return data
// }
// async function callWeather(city){
//     Getweather(city)
//     .then((response)=>{
//         console.log(response);
//         document.querySelector(".result").innerHTML = `
//   <p>Weather in ${response.name}, ${response.sys.country}</p>
//   <p>${response.main.temp}°C — feels like ${response.main.feels_like}°C</p>
//   <p>${response.weather[0].description}</p>
//   <p>Humidity: ${response.main.humidity}% · Wind: ${response.wind.speed} m/s</p>
// `;
//     })
//     .catch((err)=>{
//         console.log(err);
//     })
// }
// let result = document.querySelector(".search");
// result.addEventListener("click",()=>{
//     const city_name=document.getElementById("city-name").value.trim();
//     if (city_name === ""){
//          alert("Enter Valid  City Name");
//          return;
//     }
//     callWeather(city_name)
// })

async function Getweather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=f05795a140b11fb281eda766736c13ac&units=metric`;
  let weather = await fetch(url);
  let data = await weather.json();
  return data;
}

function getTempClass(temp) {
  if (temp <= 0) return "temp-freezing";
  if (temp <= 10) return "temp-cold";
  if (temp <= 18) return "temp-cool";
  if (temp <= 25) return "temp-mild";
  if (temp <= 32) return "temp-warm";
  return "temp-hot";
}

const TEMP_CLASSES = [
  "temp-freezing",
  "temp-cold",
  "temp-cool",
  "temp-mild",
  "temp-warm",
  "temp-hot",
];

function setBackgroundForTemp(temp) {
  const bg = document.querySelector(".full");
  bg.classList.remove(...TEMP_CLASSES);
  bg.classList.add(getTempClass(temp));
}

async function callWeather(city) {
  Getweather(city)
    .then((response) => {
      console.log(response);

      if (response.cod !== 200) {
        document.querySelector(".result").className = "result error";
        document.querySelector(".result").innerHTML =
          `<p>${response.message || "City not found"}</p>`;
        return;
      }

      const temp = response.main.temp;

      setBackgroundForTemp(temp);

      document.querySelector(".result").className = "result";
      document.querySelector(".result").innerHTML = `
  <div class="temp">${Math.round(temp)}°C</div>
  <div class="desc">${response.weather[0].description}</div>
  <div class="meta">${response.name}, ${response.sys.country} · Feels like ${Math.round(response.main.feels_like)}°C</div>
  <div class="meta">Humidity: ${response.main.humidity}% · Wind: ${response.wind.speed} m/s</div>
`;
    })
    .catch((err) => {
      console.log(err);
      document.querySelector(".result").className = "result error";
      document.querySelector(".result").innerHTML =
        `<p>Something went wrong. Please try again.</p>`;
    });
}

let result = document.querySelector(".search");
result.addEventListener("click", () => {
  const city_name = document.getElementById("city-name").value.trim();
  if (city_name === "") {
    alert("Enter Valid  City Name");
    return;
  }
  callWeather(city_name);
});
