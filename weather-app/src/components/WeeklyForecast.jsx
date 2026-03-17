//Problems or Needs:
//Display the Weekly weather forecast
//Need to get the 7 day forecast from the server throught the API

import { useWeatherContext } from "../contexts/WeatherContext";

function WeeklyForecast() {
    const { weather } = useWeatherContext();

    const days = weather?.forecast?.forecastday || [];

    return (
        <div className="d-flex flex-column">
            {days.map((day, index) => (
                <div
                    key={index}
                    className="d-flex justify-content-between align-items-center py-3 px-2"
                    style={{
                        borderBottom: index < days.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                    }}
                >
                    <span className="fw-semibold" style={{ color: '#f0f9ff', fontSize: '0.9rem', minWidth: '90px' }}>
                        {new Date(day.date).toLocaleDateString("en-US", { weekday: "long" })}
                    </span>
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem', flex: 1, textAlign: 'center' }}>
                        {day.day.condition.text}
                    </span>
                    <span className="fw-bold" style={{ color: '#38bdf8', fontSize: '1rem', minWidth: '52px', textAlign: 'right' }}>
                        {day.day.maxtemp_c}°C
                    </span>
                </div>
            ))}
        </div>
    );
}

export default WeeklyForecast;