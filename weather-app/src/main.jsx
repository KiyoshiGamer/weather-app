import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.jsx'
import Weather from './pages/Weather.jsx';
import { WeatherProvider } from './contexts/WeatherContext.jsx';
import 'react-loading-skeleton/dist/skeleton.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WeatherProvider>
      <App/>
    </WeatherProvider>
  </StrictMode>,
)
