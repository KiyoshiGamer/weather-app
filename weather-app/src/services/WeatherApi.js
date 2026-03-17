// Problem or Needs:
// The app may request data multiple times so it does waste API calls
// Before calling the API, check the local storage first if the data exist before 10 minutes
// Need to store the recent(10 minutes) weather data in the local Storage so we avoid calling them often
// Use try catch to catch an error during fetching and storing

// Caching

const API_KEY = "25aec157be264a2b9b4122522261303"
const BASE_URL = "http://api.weatherapi.com/v1"

export const getWeather = async (city) => {

    // Create a unique cache key for the city's cached data
    const cacheKey = `weather-${city}`;

    // Try to get the cached data from the browser storage, the data is a string
    const cached = localStorage.getItem(cacheKey);

    // Convert the cached data(string) in to JS object so we can use it
    const parsed = cached ? JSON.parse(cached) : null;

    // Check if the data exist in the cache
    // Sometimes the data in the cache stores falsy or undefined especially on the first render
    if(parsed){

        // Check if the cache is still valid, //Date.now() = current time in milliseconds
        // parsed.timestamp = time when the data was saved
        const isCacheValid = Date.now() - parsed.timestamp < 10 * 60 * 1000;

        if(isCacheValid) {
            console.log("Using cached data");
            return parsed.data;
        }
        
    }

    // MAke the API request
    try {
        //Fetch data from the API, 7-day forecast
        const response = await fetch(`${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=7`);

        // Check if API returned an error
        if(!response.ok) {
            throw new Error("City not found or API error");
        }

        // Convert the response to JSON
        const data = await response.json();

        // After converting the data into json, store it in the local storage
        // Store the data and the timestamp(the current time it was stored)
        localStorage.setItem(cacheKey, JSON.stringify({data, timestamp: Date.now()}));

        // Return the data
        return data;

    } catch (error) {
        console.error("Weather fetch failed: ", error);

        
        if(parsed) {
            console.log("Using expired cached data due to API failure");
            return parsed.data;
        }

        throw new Error("Unable to fetch weather data. Please try again later.")
    }
     
}