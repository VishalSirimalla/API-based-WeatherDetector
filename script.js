
const inputCity =document.querySelector("#cityInput");
document.querySelector("#weatherForm").addEventListener("submit", async(event)=>{
    event.preventDefault();
    const city = inputCity.value;
    const api_key = 'f77087c75aa28d88ae1c5484dfe59347';
    const api_url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
     try {
        const data = await fetch(api_url);

        if (!data.ok) {
            alert("City not found! Check spelling.");
            return;
        }

        const response = await data.json();
        console.log(response);
        inputCity.value = "";   

        // Update on screen
        document.querySelector(".city").textContent = response.name;

        // let now = new Date();
        // document.querySelector(".box p").textContent = now.toLocaleString();

        document.querySelector(".temp").textContent = response.main.temp + "°C";
        document.querySelector(".humidity").textContent = response.main.humidity + "%";
        document.querySelector(".wind").textContent = response.wind.speed + "km/h";

        const iconCode =response.weather[0].icon;
        document.querySelector(".logo img").src =`https://openweathermap.org/img/wn/${iconCode}@2x.png`;
const utcSeconds = response.dt;        // current time in UTC (seconds)
const timezoneOffset = response.timezone; // timezone difference (seconds)

const localDate = new Date((utcSeconds + timezoneOffset) * 1000);

// Format the date
const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",

};

document.querySelector(".box p").textContent = localDate.toLocaleString("en-US", options);


    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }
});

