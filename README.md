🌤️ Weather App (React + OpenWeather API)

A simple and beautiful React Weather Application that displays the current temperature, weather condition, and city information using the OpenWeather API.
Users can search for any city and instantly get updated weather details.

🚀 Features

🌎 Search weather of any city

🌡️ Displays temperature in Celsius

⛅ Dynamic weather icons based on weather condition

📆 Shows current date

🎨 Modern UI using Tailwind CSS

⚡ Fast API integration using fetch()

🔄 Real-time updates on city search

🛠️ Tech Stack

React.js

Tailwind CSS

OpenWeather API

JavaScript (ES6+)

📦 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/weather-app.git

2️⃣ Install dependencies
npm install

3️⃣ Add your OpenWeather API key

Create a file:

.env


Inside add:

REACT_APP_API_KEY=your_api_key_here


(If you used the key directly in code, skip this step.)

4️⃣ Start the app
npm start


Your app will now run at:

http://localhost:3000

🔍 API Used

Weather info is fetched from:

https://api.openweathermap.org/data/2.5/weather

📁 Folder Structure
weather-app/
│── public/
│   ├── Cloud.png
│   ├── Rain.png
│   ├── Sun.png
│   └── mist.png
│
│── src/
│   ├── Body.jsx
│   ├── App.js
│   └── index.js
│
│── package.json
│── tailwind.config.js
│── README.md

🧩 How It Works

App loads with a default city (Delhi)

API is called inside useEffect()

Data is stored in state using:

const [weatherData, setWeatherData] = useState(null);


Temperature is converted from Kelvin → Celsius:

Math.round(weatherData.main.temp - 273.15)


Weather icons update dynamically based on:

Clouds, Rain, Clear, Mist, Haze
