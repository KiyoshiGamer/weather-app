//Problems or Needs:
//Display the forecast of each City
//Need to be asynchronous so that our App will not freeze and can get data
//If a city card will be clicked, it will display a modal displaying weekly forecast of the city

import { useEffect, useState } from "react";
import { useWeatherContext } from "../contexts/WeatherContext";
import { getWeather } from "../services/WeatherApi";

//Create a list of city to display
//We cannot just randomize the forecast display of each city from the API or get the hottest temp_c 
const cityList = [
    "Manila", "Cebu", "Davao", "Quezon City",
    "Taguig", "Baguio", "Iloilo", "Cagayan de Oro",
    "Zamboanga", "Bacolod", "Butuan", "Tacloban",
    "General Santos", "Angeles", "Legazpi",
    "Puerto Princesa", "Vigan", "Laoag", "Naga",
    "Dumaguete", "Surigao", "Pagadian", "Dipolog",
    "Koronadal"
];

function getConditionIcon(text = "") {
    const t = text.toLowerCase();
    if (t.includes("sun") || t.includes("clear")) return "☀️";
    if (t.includes("rain") || t.includes("drizzle") || t.includes("shower")) return "🌧️";
    if (t.includes("thunder") || t.includes("storm")) return "⛈️";
    if (t.includes("snow") || t.includes("sleet") || t.includes("blizzard")) return "❄️";
    if (t.includes("fog") || t.includes("mist") || t.includes("haze")) return "🌫️";
    if (t.includes("cloud") || t.includes("overcast")) return "☁️";
    if (t.includes("wind") || t.includes("gale")) return "💨";
    return "🌤️";
}

function CityForecastCard() {
    //citiesWeather is the one where we store as an array the weather forecast of all the cities
    const [citiesWeather, setCitiesWeather] = useState([]);
    const [selectedCity, setSelectedCity] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);

    //use useEffect too avoid multiple API calls 
    //This runs only once and after running, the forecast of each cities will display
    useEffect(() => {
        //This is the function to get the Forecast
        //Need to be asynchronous because you fetch many data and don't wait for the others to be finised
        //It takes a long time because you wait for each city to call one by one when its not async
        const fetchCitiesWeather = async () => {

            setLoading(true);
            //Fetch the weather Forecast of each cities asynchronously 
            //Promise is a future result that may return a data or an error, without promises,
            //the website will freeze and waits until the data is retrieve
            //Use Promise.all to wait for the city to fetch before storing it into the results
            const results = await Promise.all(cityList.map(city => getWeather(city)));
            //Remove boolean result like false, undefined and null
            setCitiesWeather(results.filter(Boolean));
            setLoading(false); 
        };
        fetchCitiesWeather();
    }, []);

    //After clicking the CityForecastCard, a modal will be open
    const openModal = (city) => {
        //setSelectedihCity has a value now and update the state, selectedCity has now a value
        setSelectedCity(city);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedCity(null);
    };

    const cardStyle = {
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        cursor: "pointer",
        transition: "transform 0.15s ease, border-color 0.15s ease, background 0.15s ease",
        width: "100%",
    };

    

    return (
        <>
            {/* City Grid */}
            <div className="row g-3">
                {citiesWeather.map((city, index) => {
                    const condition = city.current?.condition?.text || "";
                    const icon = getConditionIcon(condition);
                    const temp = city.current?.temp_c;
                    const humidity = city.current?.humidity;
                    const rain = city.forecast?.forecastday?.[0]?.day?.daily_chance_of_rain;

                    return (
                        <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index}>
                            <div
                                style={cardStyle}
                                className="d-flex flex-column align-items-center text-center p-3"
                                /* When i click a city card/div element of the forecast of a city,
                                    it will run the openModal function and pass the city object as a parameter*/
                                onClick={() => openModal(city)} 
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = "rgba(56,189,248,0.1)";
                                    e.currentTarget.style.borderColor = "rgba(56,189,248,0.3)";
                                    e.currentTarget.style.transform = "translateY(-3px)";
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <span style={{ fontSize: "1.6rem", marginBottom: "6px" }}>{icon}</span>
                                <span
                                    className="fw-semibold d-block"
                                    style={{ color: "#f0f9ff", fontSize: "0.82rem", marginBottom: "6px", lineHeight: 1.3 }}
                                >
                                    {city.location.name}
                                </span>
                                <span
                                    className="fw-bold d-block"
                                    style={{ color: "#ffffff", fontSize: "1.3rem", letterSpacing: "-0.5px", lineHeight: 1 }}
                                >
                                    {temp}°C
                                </span>
                                <div className="d-flex gap-2 mt-2">
                                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>💧 {humidity}%</span>
                                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>🌧️ {rain}%</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Modal */}
            {showModal && selectedCity && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    onClick={(e) => e.target === e.currentTarget && closeModal()}
                    style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div
                            className="modal-content border-0"
                            style={{
                                background: "#0f1f35",
                                border: "1px solid rgba(255,255,255,0.1) !important",
                                borderRadius: "20px",
                                overflow: "hidden",
                            }}
                        >
                            {/* Modal Header */}
                            <div
                                className="modal-header border-0 pb-0"
                                style={{ padding: "20px 24px 12px" }}
                            >
                                <div className="d-flex flex-column">
                                    <span
                                        style={{
                                            fontSize: "0.68rem",
                                            color: "#38bdf8",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.12em",
                                            fontWeight: 600,
                                            marginBottom: "4px",
                                        }}
                                    >
                                        7-Day Forecast
                                    </span>
                                    <h5
                                        className="modal-title fw-bold mb-0"
                                        style={{ color: "#f0f9ff", fontSize: "1.2rem", letterSpacing: "-0.3px" }}
                                    >
                                        {getConditionIcon(selectedCity.current?.condition?.text)}{" "}
                                        {selectedCity.location.name}
                                    </h5>
                                    <span style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "2px" }}>
                                        {selectedCity.location.country}
                                    </span>
                                </div>
                                <button 
                                    type="button"
                                    onClick={closeModal}
                                    style={{
                                        background: "rgba(255,255,255,0.07)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "10px",
                                        color: "#94a3b8",
                                        width: "32px",
                                        height: "32px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        fontSize: "1rem",
                                        flexShrink: 0,
                                        alignSelf: "flex-start",
                                    }}
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Current conditions summary */}
                            <div
                                className="d-flex gap-3 mx-4 mb-3 p-3"
                                style={{
                                    background: "rgba(56,189,248,0.07)",
                                    borderRadius: "12px",
                                    border: "1px solid rgba(56,189,248,0.12)",
                                }}
                            >
                                <div className="d-flex flex-column">
                                    <span style={{ fontSize: "0.68rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Temp</span>
                                    <span className="fw-bold" style={{ color: "#f0f9ff", fontSize: "1.1rem" }}>{selectedCity.current.temp_c}°C</span>
                                </div>
                                <div className="d-flex flex-column">
                                    <span style={{ fontSize: "0.68rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Humidity</span>
                                    <span className="fw-bold" style={{ color: "#f0f9ff", fontSize: "1.1rem" }}>{selectedCity.current.humidity}%</span>
                                </div>
                                <div className="d-flex flex-column">
                                    <span style={{ fontSize: "0.68rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Wind</span>
                                    <span className="fw-bold" style={{ color: "#f0f9ff", fontSize: "1.1rem" }}>{selectedCity.current.wind_kph} km/h</span>
                                </div>
                                <div className="d-flex flex-column">
                                    <span style={{ fontSize: "0.68rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>UV</span>
                                    <span className="fw-bold" style={{ color: "#f0f9ff", fontSize: "1.1rem" }}>{selectedCity.current.uv}</span>
                                </div>
                            </div>

                            {/* Modal Body — weekly forecast */}
                            <div className="modal-body pt-0" style={{ padding: "0 24px 20px" }}>
                                <div className="d-flex flex-column">
                                    {/* Selected city has a value, its an object array with multiple data inside it */}
                                    {selectedCity.forecast.forecastday.map((day, i, arr) => (
                                        <div
                                            key={i}
                                            className="d-flex justify-content-between align-items-center py-3"
                                            style={{
                                                borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                                            }}
                                        >
                                            <span
                                                className="fw-semibold"
                                                style={{ color: "#f0f9ff", fontSize: "0.9rem", minWidth: "90px" }}
                                            >
                                                {new Date(day.date).toLocaleDateString("en-US", { weekday: "long" })}
                                            </span>
                                            <span style={{ color: "#94a3b8", fontSize: "0.82rem", flex: 1, textAlign: "center" }}>
                                                {getConditionIcon(day.day.condition.text)} {day.day.condition.text}
                                            </span>
                                            <span
                                                className="fw-bold"
                                                style={{ color: "#38bdf8", fontSize: "0.95rem", minWidth: "52px", textAlign: "right" }}
                                            >
                                                {day.day.maxtemp_c}°C
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default CityForecastCard;