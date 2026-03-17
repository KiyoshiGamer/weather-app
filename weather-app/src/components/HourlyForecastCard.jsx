//Problem or Need: 
//Display the forecast every 3-hours
//The starting time of the forecast should be 00:00, 3:00, 6:00, 9:00
//Every starting time is updated always
//Need to get 2-day forecast for updated 3 hour forecast when it reaches 12PM - 12AM


import { useWeatherContext } from "../contexts/WeatherContext";

function HourlyForecastCard() {
  //weather stores the data(objects)
  const { weather } = useWeatherContext();
  //Get today hourly forecast, hour is an objects with multiple data like temp, humid, and rain
  const todayHours = weather?.forecast?.forecastday?.[0]?.hour || [];
  //Get tomorrow hourly forecast
  const tomorrowHours = weather?.forecast?.forecastday?.[1]?.hour || [];
  //Store them into an array
  const hourlyData = [...todayHours, ...tomorrowHours];

  //Get the current date and time according to the computer or device clock
  const now = new Date();

  //This function filter the hours, only every 
  const filteredHours = hourlyData
    //This filter creates another array of hours, it keeps only the forecast time or hours that is greater than the current time or hour
    //If the current hour is 9:56 pm, it will filter the 9pm, 8pm, 7pm until 12am, so only remains 10pm until 11pm of the next day
    //getTime() functions transform the time into milliseconds so we can compare time which is greater than the other
    .filter((hour) => new Date(hour.time).getTime() > now.getTime())
    //After filtering the updated hours, this filter creates another array which only divisible by 3
    //.getHours() transform the 10:00 time into an integer
    .filter((hour) => new Date(hour.time).getHours() % 3 === 0)
    //Slice in javascript return an array from index 0 and index 5 only so 6 data in the array
    .slice(0, 6);

  return (
    <div className="row text-center p-3 g-4">
      {filteredHours.map((hour, index) => (
        <div
          key={index}
          className="col-4 d-flex col-lg-2 flex-column align-items-center"
        >
          <div
            className="d-flex flex-column align-items-center p-2 w-100"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '14px',
            }}
          >
            <span style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: '6px' }}>
              {new Date(hour.time).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
            <span style={{ fontSize: '1.4rem', margin: '4px 0' }}>☁️</span>
            <span className="fw-semibold" style={{ color: '#f0f9ff', fontSize: '0.9rem' }}>
              {hour.temp_c}°C
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HourlyForecastCard;