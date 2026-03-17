import { useEffect, useState } from "react"
import { getWeather } from "../services/WeatherApi";


export const useWeather = (city) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWeather = async () => {
            setLoading(true);
            setError(null);

            try{
                const data = await getWeather(city);
                setWeather(data);
            } catch (err) {
                setError(err);
            }
            finally{
                setLoading(false);
            }
        }
        if(city){
            fetchWeather();
        }
    }, [city])

    return { weather, loading, error};
}