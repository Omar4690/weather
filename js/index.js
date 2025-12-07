getWeather();

let todayCard = document.querySelector('.today-temp');
let tommorrowCard = document.querySelector(' .tomorrow-temp');
let afterTomCard = document.querySelector('.after-tom-temp');


let searchInput = document.querySelector('input')
searchInput.addEventListener('input', () => {
    getWeather()
})




async function getLocation() {
    try {
        let response = await fetch(`https://api.ipgeolocation.io/v2/ipgeo?apiKey=5977b39b59794bd2b2ea3cd4165aa3cf`)
        let data = await response.json();
        let location = data.location.city;
        return location
    } catch (error) {
        console.log(error);

    }
}



async function getWeather() {
    let location = await getLocation();

    if (searchInput.value.trim() !== '') {
        location = searchInput.value
    }

    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=95f94ca8d7054a03a3180514250412&q=${location}&days=3&aqi=no&alerts=no
`)
        let data = await response.json();
        console.log(data);

        Displaytoday(data)
        otherDays(data , 1)
        otherDays(data , 2)

    } catch (error) {
        console.log(error);

    }

}

function Displaytoday(data) {
    // header
    let dateApi = data.current.last_updated;
    console.log(dateApi);
    let myDate = new Date(dateApi)
    console.log(myDate);

    let today = myDate.toLocaleString("en-us", { weekday: "long" })
    let month = myDate.toLocaleString("en-us", { month: "long" })
    let day = myDate.getDate()

    // city , temp , img , text

    let city = data.location.name
    let temp = data.current.temp_c
    let img = data.current.condition.icon
    let imgURL = `https:${img}`
    let text = data.current.condition.text

    // footer
    let humidity = data.current.humidity
    let wind_kph = data.current.wind_kph
    let wind_dir = data.current.wind_dir

    const content = `<div class="d-flex justify-content-between mb-3">
                                <div class="text-secondary" style="font-size: 0.9rem;">${today}</div>
                                <div class="text-secondary" style="font-size: 0.9rem;">${day} ${month}</div>
                            </div>

                            <h5 class="mt-0 mb-3">${city}</h5>

                            <div class="mb-4 fs-2 fw-bold" >${temp} °C</div>

                            <div class="d-flex align-items-center mb-5">
                                <img src="${imgURL}" alt="" class="w-25">
                                <div class="ms-2 t-temp" >${text}</div>
                            </div>

                            <div class="d-flex justify-content-between pt-3">

                                <div class="d-flex align-items-center me-3" style="font-size: 0.9rem;">
                                    <span style="opacity: 0.7;">🌧️</span>
                                    <span class="ms-1">${humidity}%</span>
                                </div>

                                <div class="d-flex align-items-center me-3" style="font-size: 0.9rem;">
                                    <span style="opacity: 0.7;">💨</span>
                                    <span class="ms-1">${wind_kph}km/h</span>
                                </div>

                                <div class="d-flex align-items-center" style="font-size: 0.9rem;">
                                    <span style="opacity: 0.7;">🧭</span>
                                    <span class="ms-1">${wind_dir}</span>
                                </div>
                            </div>`


    todayCard.innerHTML = content
}

function otherDays(data , index) {


    let forecast = data.forecast.forecastday[index];

    // date
    let apiDate = forecast.date;
    let myDate = new Date(apiDate);
    let today = myDate.toLocaleString("en-us", { weekday: 'long' })

    // img , maxtemp , mintemp , text
    let img = forecast.day.condition.icon
    let imgURL = `https:${img}`
    let maxTemp = forecast.day.maxtemp_c
    let minTemp = forecast.day.mintemp_c

    let text = forecast.day.condition.text

    const content = `<div class="text-secondary mb-4" style="font-size: 0.9rem; text-align: left;">${today}</div>

                            <div class="mb-2">
                               <img src="${imgURL}" alt="" class="w-25">
                            </div>

                            <div class="mb-1 fs-4 fw-bold" >${maxTemp}°C</div>

                            <div class="mb-3 text-secondary fs-6" >${minTemp}°C</div>

                            <div class="t-temp">${text}</div>`




    if (index === 1) {
        tommorrowCard.innerHTML = content
    } else if(index === 2){
        afterTomCard.innerHTML = content
    }else{
        console.log("error")
    }

}

