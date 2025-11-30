import React, { useEffect, useState } from "react";

function Body() {
    const [city, setCity] = useState("Delhi");
    const [weatherData, setWeatherData] = useState(null);

    const API_KEY = "1c6bf48f39295baed9703f9a40bd035e";

    const fetchWeatherData = async () => {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
        );
        const data = await response.json();
        console.log(data)
        setWeatherData(data);
    };

    useEffect(() => {
        fetchWeatherData();
    }, []);


    const getWeatherUrl = (main) => {
        switch (main) {
            case "Clouds":
                return "images/Cloud.png";
            case "Rain":
                return "images/Rain.png";
            case "Mist":
                return "images/mist.png";
            case "Haze":
                return "images/Sun.png";
            default:
                return "images/Cloud.png"

        }

    }
    const currentDate = new Date();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const FormattedData = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;

    const handleInputChange = (event) => setCity(event.target.value);

    const handleSubmit = (event) => {
        event.preventDefault();
        fetchWeatherData();
    };

    return (
        <div className="flex justify-center items-center w-full">
            {weatherData && (
                <div
                    className="
            flex flex-col items-center gap-4
            w-[90%] sm:w-[70%] md:w-[50%] lg:w-[30%] xl:w-[22%]
            bg-gradient-to-b from-[#14B1F8] to-[#0D8BD2]
            p-6 rounded-2xl shadow-xl text-white
          "
                >
                    <h1 className="text-lg text-white/70 font-light tracking-wide">
                        {FormattedData}
                    </h1>

                    <div className="text-3xl font-semibold">
                        {weatherData.name}
                    </div>

                    <img
                        className="h-32 drop-shadow-xl"
                        src={getWeatherUrl(weatherData.weather[0].main)}
                        alt="weather-icon"
                    />

                    <h2 className="text-7xl font-bold leading-none"> {Math.round(weatherData.main.temp - 273.15)}°</h2>

                    <h2 className="text-xl font-medium text-white/90 -mt-2">{weatherData.weather[0].main}</h2>


                    <form
                        onSubmit={handleSubmit}
                        className="w-full flex items-center mt-4"
                    >
                        <input
                            onChange={handleInputChange}
                            className="
                flex-1
                px-4 py-2
                bg-white/20
                text-white
                placeholder-white/70
                rounded-l-xl
                outline-none
                focus:ring-2 focus:ring-white
              "
                            placeholder="Enter your city"
                        />

                        <button
                            className="
                bg-white
                text-[#14B1F8]
                font-semibold
                px-5 py-2
                rounded-r-xl
                hover:bg-gray-200
                transition
              "
                        >
                            Get
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default Body;
