import { createContext, useContext, useState, useEffect } from "react"
import { getWeather } from '../services/WeatherApi';

// Create a global container using createContext()
const WeatherContext = createContext(); 

//Allows component to read data from the global container using useContext
export const useWeatherContext = () => useContext(WeatherContext);

export const WeatherProvider = ({children}) => {

    //Initialize City
    const [City, setCity] = useState(() => {

        //Get the data from the localStorage and store it
        const stored = localStorage.getItem("City");

        // ✅ Guard against null, "undefined", or empty string
        try {

            //Convert the data that you get to an object using parse and store it to a variable
            const parsed = JSON.parse(stored);
            
            //Check if its truthy(undefined, false, "", null) and return the value
            //If not truthy then return "Manila as the initialize value"
            //Sometimes localStorage stores the string undefined
            return parsed && parsed !== "undefined" ? parsed : "Manila";

            //Instead of your program crashing, catch handles it, if the value stored is not a valid JSON
        } catch {
            return "Manila";
        }
    });

    const [weather, setWeather] = useState(null);
    const [loading, setloading] = useState(false);
    const [error, setError] = useState("")
    //Run this effect every time the value of the City changes
    useEffect(() => {

        //A function to fetch weather
        const fetchWeather = async () => {

            try {
                setloading(true);
                setError("");
                await new Promise((resolve) => setTimeout(resolve, 2000));
                //fetch the weather using getWeather function from the WeatherApi and store the data
                const data = await getWeather(City);
                
                localStorage.setItem("City", JSON.stringify(City))
                //Update the state, then components render, weather has now a value of data objects
                setWeather(data);
                setloading(false);
            } catch (error) {
                if(error.message.includes("400")){
                    setError("City not found. Please check the spelling.");
                }
                else{
                    setError("Something went wrong. Please try again later.");
                }
                setWeather(null);
            }
            finally {
                setloading(false);
            }
        }
        //Call the function inside 
        fetchWeather();
        
    }, [City])


    const value = {
        City,
        setCity,
        loading,
        error,
        weather
    }

    return <WeatherContext.Provider value={value}>
        {children}
    </WeatherContext.Provider>
}