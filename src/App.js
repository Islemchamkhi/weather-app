import React from "react";
import Header from "./components/Header";
import WeatherCard from "./components/WeatherCard";

const dataWeather = [
  { city: "Tunis", temperature: "26°C", icon: "/assets/some_sun.png" },
  { city: "Bizerte", temperature: "25°C", icon: "/assets/some_clouds.png" },
  { city: "Sousse", temperature: "23°C", icon: "/assets/some_clouds.png" },
  { city: "Nabeul", temperature: "22°C", icon: "/assets/some_clouds.png" },
   { city: "Monastir", temperature: "29°C", icon: "/assets/some_sun.png" },
  { city: "Mahdia", temperature: "27°C", icon: "/assets/some_sun.png" },
  { city: "Sfax", temperature: "30°C", icon: "/assets/some_sun.png" },
  { city: "Gabès", temperature: "32°C", icon: "/assets/weather-icon.png" },
  { city: "Médenine", temperature: "34°C", icon: "/assets/some_sun.png" },
  { city: "Tataouine", temperature: "36°C", icon: "/assets/some_sun.png" },
  { city: "Tozeur", temperature: "38°C", icon: "/assets/weather-icon.png" },
  { city: "Kebili", temperature: "37°C", icon: "/assets/weather-icon.png" },
  { city: "Gafsa", temperature: "35°C", icon: "/assets/some_sun.png" },
  { city: "Kairouan", temperature: "33°C", icon: "/assets/some_sun.png" },
  { city: "Siliana", temperature: "28°C", icon: "/assets/some_clouds.png" },
  { city: "Beja", temperature: "26°C", icon: "/assets/some_rain.png" },
  { city: "Jendouba", temperature: "27°C", icon: "/assets/some_rain.png" },
  { city: "Kef", temperature: "25°C", icon: "/assets/some_clouds.png" },
  { city: "Zaghouan", temperature: "28°C", icon: "/assets/some_sun.png" },
  { city: "Sidi Bouzid", temperature: "32°C", icon: "/assets/weather-icon.png" },
  { city: "Manouba", temperature: "26°C", icon: "/assets/some_clouds.png" },
  { city: "Ben Arous", temperature: "27°C", icon: "/assets/some_clouds.png" },
  { city: "Ariana", temperature: "26°C", icon: "/assets/some_sun.png" },
  { city: "Kasserine", temperature: "29°C", icon: "/assets/some_clouds.png" },
  { city: "Douz", temperature: "37°C", icon: "/assets/weather-icon.png" },
];

function App() {
  return (
    <>
      <Header />
      <div
        className="weather-list"
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {dataWeather.map((weather, index) => (
          <WeatherCard
            key={index}
            city={weather.city}
            temperature={weather.temperature}
            icon={weather.icon}
          />
        ))}
      </div>
    </>
  );
}

export default App;
