import { useState } from "react";
import Navbar from "../components/Navbar";

const INDIAN_CITIES = [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
    "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
    "Kanpur", "Nagpur", "Indore", "Bhopal", "Patna",
    "Ludhiana", "Agra", "Nashik", "Vadodara", "Surat",
    "Amritsar", "Varanasi", "Meerut", "Rajkot", "Aurangabad",
    "Coimbatore", "Vijayawada", "Madurai", "Ranchi", "Guwahati"
];

export default function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWeather = async (selectedCity) => {
        const searchCity = selectedCity || city;
        if (!searchCity.trim()) return;

        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const res = await fetch(`https://krishimitra-backend-c19c.onrender.com/api/weather?city=${searchCity}`);
            const data = await res.json();

            if (res.ok) {
                setWeather(data);
                setCity(searchCity);
            } else {
                setError("City not found! Try another city name.");
            }
        } catch (err) {
            setError("Cannot connect to server!");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
            <Navbar />

            <div className="max-w-4xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">🌤️ Weather Updates</h1>
                <p className="text-gray-500 mb-8">Plan your farming activities with accurate forecasts</p>

                {/* Search */}
                <div className="flex gap-3 mb-4">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter city name..."
                        className="flex-1 border border-gray-200 rounded-full px-5 py-3 outline-none focus:border-green-400 shadow-sm"
                        onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
                    />
                    <button
                        onClick={() => fetchWeather()}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition"
                    >
                        Search
                    </button>
                </div>

                {/* Quick city buttons */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {INDIAN_CITIES.slice(0, 10).map((c) => (
                        <button
                            key={c}
                            onClick={() => fetchWeather(c)}
                            className="bg-white border border-gray-200 hover:border-green-400 hover:text-green-600 text-gray-600 text-xs px-3 py-1 rounded-full transition shadow-sm"
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 text-red-600">
                        ❌ {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="text-center py-10">
                        <div className="text-5xl animate-bounce mb-4">🌤️</div>
                        <p className="text-gray-500">Fetching weather data...</p>
                    </div>
                )}

                {/* Weather Data */}
                {weather && !loading && (
                    <>
                        {/* Current Weather Card */}
                        <div className="bg-gradient-to-r from-blue-500 to-blue-400 rounded-3xl p-8 text-white mb-6 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-sm mb-1">📍 {weather.city}, India</p>
                                    <div className="text-7xl font-bold mb-2">{weather.temp}°C</div>
                                    <p className="text-xl font-medium capitalize">{weather.description}</p>
                                    <p className="text-blue-100 text-sm mt-1">Feels like {weather.feels_like}°C</p>
                                </div>
                                <div className="text-9xl">{weather.icon}</div>
                            </div>

                            <div className="flex gap-8 mt-6 pt-6 border-t border-blue-300">
                                <div>
                                    <p className="text-blue-100 text-xs">Humidity</p>
                                    <p className="font-bold text-lg">💧 {weather.humidity}%</p>
                                </div>
                                <div>
                                    <p className="text-blue-100 text-xs">Wind Speed</p>
                                    <p className="font-bold text-lg">💨 {weather.wind_speed} km/h</p>
                                </div>
                                <div>
                                    <p className="text-blue-100 text-xs">Condition</p>
                                    <p className="font-bold text-lg">{weather.icon} {weather.condition}</p>
                                </div>
                            </div>
                        </div>

                        {/* Farming Tip */}
                        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 flex gap-4 items-start">
                            <span className="text-3xl">🌱</span>
                            <div>
                                <p className="font-bold text-green-800">Farming Tip for Today</p>
                                <p className="text-green-700 text-sm mt-1">{weather.farming_tip}</p>
                            </div>
                        </div>

                        {/* 7-Day Forecast */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <h2 className="font-bold text-gray-800 text-lg mb-4">7-Day Forecast</h2>
                            <div className="grid grid-cols-7 gap-2">
                                {weather.forecast.map((day, i) => (
                                    <div key={i} className="flex flex-col items-center bg-gray-50 rounded-xl p-3 hover:bg-blue-50 transition">
                                        <p className="text-xs text-gray-500 font-medium">{day.day}</p>
                                        <span className="text-2xl my-2">{day.icon}</span>
                                        <p className="text-sm font-bold text-gray-800">{day.temp_max}°</p>
                                        <p className="text-xs text-gray-400">{day.temp_min}°</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {/* Default message */}
                {!weather && !loading && !error && (
                    <div className="text-center py-16">
                        <div className="text-7xl mb-4">🌾</div>
                        <p className="text-gray-500 text-lg">Search for your city to get weather updates!</p>
                        <p className="text-gray-400 text-sm mt-2">Click any city above or type your city name</p>
                    </div>
                )}
            </div>
        </div>
    );
}