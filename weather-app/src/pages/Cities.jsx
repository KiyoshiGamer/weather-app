import CityForecastCard from "../components/CityForecastCard";
import { useWeatherContext } from "../contexts/WeatherContext";
import SkeletonCityCard from "../skeletons/SkeletonCityCard";

function Cities() {
    const { loading } = useWeatherContext();
    return (
        <div
            className="container-fluid p-3"
            style={{ minHeight: "100vh" }}
        >
            {/* Header */}
            <div className="mb-4 px-1">
                <h2
                    className="fw-bold mb-1"
                    style={{ color: "#f0f9ff", fontSize: "1.4rem", letterSpacing: "-0.3px" }}
                >
                    🏙️ Cities
                </h2>
                <span style={{ color: "#64748b", fontSize: "0.82rem" }}>
                    Tap any city to see its weekly forecast
                </span>
            </div>

            {/* City Grid */}
            {loading 
            ? <SkeletonCityCard/>
        : (
            <CityForecastCard />
        )}
        </div>
    );
}

export default Cities;