import { useEffect, useState } from 'react';
import HourlyForecastCard from '../components/HourlyForecastCard';
import WeeklyForecast from '../components/WeeklyForecast';
import { useWeatherContext } from '../contexts/WeatherContext';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

function Weather() {
    const { weather, City, setCity, loading, error } = useWeatherContext();
    const city = weather?.location?.name;
    const temp_c = weather?.current?.temp_c;
    const chance_of_rain = weather?.forecast?.forecastday?.[0]?.day?.daily_chance_of_rain;
    const feelslike_c = weather?.current?.feelslike_c;
    const wind_kph = weather?.current?.wind_kph;
    const uv = weather?.current?.uv;

    //Lazy initialization for new value of the city
    const [newCity, setNewCity] = useState(() => {
        //Check if there is a value in the local storage true/false
        return localStorage.getItem("City")
        //If there is a New value , return a object/value, the object stored is still a string so we need to convert it into object
            ? JSON.parse(localStorage.getItem("City"))
            //If there is no New Value of the City, return the default City
            : City || "";
        //After this, the setNewCity has a initial value now
    });

    //This is the function that handles the searching when you click the seach button
    const handleSearch = (e) => {
        //Necessary for form submitting to avoid bugs or other things
        e.preventDefault();
        //Don't run the function if the search input is empty
        if (!newCity.trim()) return;
        //Update the City variable using setCity function/state(this is from the contexts) with the newCity(the value is from the input)
        setCity(newCity);
    };
    
    //Run after the City changed its value, it changes because the user clicked  the search button and run the function handleSearch
    useEffect(() => {
        setNewCity(City);
    }, [City]);

    return (
        <div className="container-fluid p-3" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', minHeight: '100vh' }}>
                {error && (
                    <div
                        className="d-flex align-items-center gap-2 mb-3 px-4 py-3"
                        style={{
                            background: 'rgba(239,68,68,0.15)',       // soft red tint matching dark theme
                            border: '1px solid rgba(239,68,68,0.4)',  // subtle red border
                            borderRadius: '14px',
                            color: '#fca5a5',                         // light red text, readable on dark bg
                        }}
                    >
                        {/* Icon to make the error immediately obvious */}
                        <span style={{ fontSize: '1.2rem' }}>❌</span>

                        <div className="d-flex flex-column">
                            {/* The actual error message coming from WeatherContext */}
                            <span className="fw-semibold" style={{ fontSize: '0.95rem' }}>
                                {error}
                            </span>

                            {/* Helper text so the user knows what to do */}
                            <span style={{ fontSize: '0.78rem', opacity: 0.75 }}>
                                Please check the city name and try again.
                            </span>
                        </div>
                    </div>
                )}
                <div className="row">
                    {/* LEFT COLUMN */}
                    <div className="col-12 col-lg-7">
                        <header className="mb-4 ms-3">
                            <form className="d-flex" onSubmit={handleSearch}>
                                <input
                                    className="form-control me-2 border-0 text-white"
                                    type="search"
                                    placeholder="Search city..."
                                    aria-label="Search"
                                    value={newCity}
                                    onChange={(e) => setNewCity(e.target.value)}
                                    style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                />
                                <button
                                    className="btn fw-semibold px-4"
                                    type="submit"
                                    style={{
                                        background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 14px rgba(56,189,248,0.35)',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    Search
                                </button>
                            </form>
                        </header>

                        <main className="d-flex flex-column">
                            <div className="d-flex flex-row justify-content-between align-items-start mb-2 px-2">
                                <div className="d-flex flex-column">
                                    

                                    {/* ── CITY NAME SKELETON ──────────────────────────────────────
                                        While loading=true, show a skeleton bar instead of the city name.
                                        - width={160}   → roughly matches the width of a city name text
                                        - height={35}   → matches the h1 font size
                                        - borderRadius  → rounds the corners of the skeleton bar
                                        When loading=false, render the real city name.
                                    ────────────────────────────────────────────────────────────── */}
                                    {loading
                                        ? <Skeleton width={160} height={35} borderRadius={8} className="mb-1" />
                                        : (
                                            <h1 className="fw-bold mb-1" style={{ color: '#f0f9ff', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
                                                {city}
                                            </h1>
                                        )
                                    }

                                    {/* ── CHANCE OF RAIN SKELETON ─────────────────────────────────
                                        Smaller bar to match the small subtitle text size.
                                        - width={140} / height={16} → fits a short one-line label
                                    ────────────────────────────────────────────────────────────── */}
                                    {loading
                                        ? <Skeleton width={140} height={16} borderRadius={8} className="mb-2" />
                                        : (
                                            <span className="mb-2" style={{ color: '#7dd3fc', fontSize: '0.9rem' }}>
                                                🌧 Chance of rain: {chance_of_rain}%
                                            </span>
                                        )
                                    }

                                    {/* ── TEMPERATURE SKELETON ────────────────────────────────────
                                        Tall bar to match the large temperature display (e.g. "32°C").
                                        - height={70} → matches the clamp(3rem, 7vw, 4.5rem) font size
                                    ────────────────────────────────────────────────────────────── */}
                                    {loading
                                        ? <Skeleton width={120} height={70} borderRadius={8} />
                                        : (
                                            <h1 className="fw-bold" style={{ color: '#ffffff', fontSize: 'clamp(3rem, 7vw, 4.5rem)' }}>
                                                {temp_c}°C
                                            </h1>
                                        )
                                    }
                                </div>

                                {/* ── WEATHER ICON SKELETON ───────────────────────────────────
                                    circle prop makes it a circular skeleton instead of a rectangle.
                                    This mimics the round look of an emoji/weather icon.
                                    - width/height={70} → matches the 4rem emoji size
                                ────────────────────────────────────────────────────────────── */}
                                <div className="ms-5" style={{ fontSize: '4rem', opacity: 0.85 }}>
                                    {loading
                                        ? <Skeleton width={70} height={70} circle />
                                        : "☀️"
                                    }
                                </div>
                            </div>

                            {/* Today's Forecast Card */}
                            <div
                                className="card my-4 border-0"
                                style={{
                                    background: 'rgba(255,255,255,0.07)',
                                    borderRadius: '20px',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                <div className="card-body">
                                    <span
                                        className="fw-bold d-block mb-2"
                                        style={{ color: '#7dd3fc', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
                                    >
                                        {/* ── CARD LABEL SKELETON ─────────────────────────────────
                                            Small thin bar to replace the "TODAY'S FORECAST" label text.
                                        ────────────────────────────────────────────────────────── */}
                                        {loading ? <Skeleton width={120} height={12} /> : "Today's Forecast"}
                                    </span>

                                    {/* ── HOURLY FORECAST SKELETON ────────────────────────────────
                                        A single wide tall bar as a placeholder for the entire
                                        HourlyForecastCard component while data is loading.
                                        - height={80} → enough height to hint at the card content
                                    ────────────────────────────────────────────────────────────── */}
                                    {loading
                                        ? <Skeleton height={80} borderRadius={12} />
                                        : <HourlyForecastCard />
                                    }
                                </div>
                            </div>

                            {/* Air Conditions Card */}
                            <div
                                className="card mb-4 border-0"
                                style={{
                                    background: 'rgba(255,255,255,0.07)',
                                    borderRadius: '20px',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span
                                            className="fw-bold"
                                            style={{ color: '#7dd3fc', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
                                        >
                                            {/* ── CARD LABEL SKELETON ─────────────────────────────────
                                                Same pattern — small bar replacing "AIR CONDITIONS" label.
                                            ────────────────────────────────────────────────────────── */}
                                            {loading ? <Skeleton width={100} height={12} /> : "Air Conditions"}
                                        </span>
                                        <button
                                            className="btn btn-sm fw-semibold px-3"
                                            style={{
                                                background: 'rgba(56,189,248,0.15)',
                                                color: '#38bdf8',
                                                border: '1px solid rgba(56,189,248,0.3)',
                                                borderRadius: '20px',
                                                fontSize: '0.78rem'
                                            }}
                                        >
                                            See more
                                        </button>
                                    </div>

                                    {/* ── AIR CONDITIONS GRID SKELETON ────────────────────────────
                                        Array(4).fill(null) creates an array of 4 empty slots → [null, null, null, null]
                                        We map over it just to repeat the skeleton block 4 times,
                                        once for each air condition item (Real Feel, Rain, UV, Wind).
                                        Each skeleton block has:
                                        - A circle  → mimics the emoji icon
                                        - A thin bar → mimics the label (e.g. "REAL FEEL")
                                        - A wider bar → mimics the value (e.g. "28°C")
                                        When loading=false, render the real air condition items instead.
                                    ────────────────────────────────────────────────────────────── */}
                                    <div className="row text-center g-3 mt-1">
                                        {loading
                                            ? Array(4).fill(null).map((_, i) => (
                                                <div key={i} className="col-6 d-flex flex-column align-items-center py-2">
                                                    <Skeleton circle width={35} height={35} className="mb-2" />  {/* icon placeholder */}
                                                    <Skeleton width={80} height={12} className="mb-1" />         {/* label placeholder */}
                                                    <Skeleton width={60} height={22} />                          {/* value placeholder */}
                                                </div>
                                            ))
                                            : [
                                                { label: 'Real Feel', value: feelslike_c !== undefined ? `${feelslike_c}°C` : '—', icon: '🌡️' },
                                                { label: 'Chance of Rain', value: chance_of_rain !== undefined ? `${chance_of_rain}%` : '—', icon: '🌧️' },
                                                { label: 'UV Index', value: uv !== undefined ? uv : '—', icon: '🔆' },
                                                { label: 'Wind Speed', value: wind_kph !== undefined ? `${wind_kph} km/h` : '—', icon: '💨' },
                                            ].map((item, i) => (
                                                <div key={i} className="col-6 d-flex flex-column align-items-center py-2">
                                                    <span style={{ fontSize: '1.4rem', marginBottom: '6px' }}>{item.icon}</span>
                                                    <span style={{ color: '#94a3b8', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                                                        {item.label}
                                                    </span>
                                                    <span className="fw-bold" style={{ color: '#f0f9ff', fontSize: '1.2rem' }}>
                                                        {item.value}
                                                    </span>
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>

                    {/* RIGHT COLUMN — 7-Day Forecast */}
                    <div className="col-12 col-lg-5 mt-4 mt-lg-0">
                        <section>
                            <div
                                className="card border-0"
                                style={{
                                    background: 'rgba(255,255,255,0.07)',
                                    borderRadius: '20px',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                <div className="card-body">
                                    <div className="mb-4">
                                        <span
                                            className="fw-bold"
                                            style={{ color: '#7dd3fc', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
                                        >
                                            {/* ── CARD LABEL SKELETON ─────────────────────────────────
                                                Small bar replacing the "7-DAY FORECAST" label.
                                            ────────────────────────────────────────────────────────── */}
                                            {loading ? <Skeleton width={100} height={12} /> : "7-Day Forecast"}
                                        </span>
                                    </div>

                                    {/* ── WEEKLY FORECAST SKELETON ────────────────────────────────
                                        Array(7).fill(null) → repeats 7 times, one row per day.
                                        Each row has 3 skeleton bars side by side to mimic:
                                        - Day name  (e.g. "Monday")   → left
                                        - Weather icon                 → center (circle)
                                        - Temperature range            → right
                                        When loading=false, render the real <WeeklyForecast /> instead.
                                    ────────────────────────────────────────────────────────────── */}
                                    {loading
                                        ? Array(7).fill(null).map((_, i) => (
                                            <div key={i} className="d-flex justify-content-between align-items-center mb-3 px-2">
                                                <Skeleton width={80} height={16} />        {/* day name */}
                                                <Skeleton circle width={30} height={30} /> {/* weather icon */}
                                                <Skeleton width={60} height={16} />        {/* temperature */}
                                            </div>
                                        ))
                                        : <WeeklyForecast />
                                    }
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
    );
}

export default Weather;