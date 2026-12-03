import { showMessage } from "./messages.js";
const WEATHER_API = `https://api.weatherapi.com/v1/current.json`;
const WEATHER_API_KEY = "1212eef5a62b4fc5afc221746260212";

const obtenerUbicacion = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("Geolocalización no soportada por tu navegador"));
            return;
        }
        const locationOptions = {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {resolve(position)},
            (error) => {
                let errorMessage = error.message;
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage  = "permiso denegado";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "posición no disponible";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "se ha agotado el tiempo de espera";
                        break;
                }
                reject(new Error(`Error al obtener la ubicación: ${errorMessage}`));
            },
            locationOptions);
    });
}

const renderWeather = (current, location) => {
    return `
        <div class="weather-card">
            <div class="weather-info">
                <img src="${current.condition.icon}" alt="${current.condition.text}">
                <span>${current.temp_c}&deg;C</span>
            </div>
            <div class="weather-location" title="${location.name}">${location.name}</div>
        </div>
    `;
}

const getWeather = async () => {    
    const weatherWidget = document.querySelector("#weather-widget");
    if (!weatherWidget) {
        return;
    }
    try {
        const ubicacion = await obtenerUbicacion();
        const { latitude, longitude } = ubicacion.coords;
        const params = new URLSearchParams({
            key: WEATHER_API_KEY,
            q: `${latitude},${longitude}`,
            aqi: "no"
        });
        const response = await fetch(`${WEATHER_API}?${params}`);
        if (!response.ok) {
            const errorMessage = response.statusText ? response.statusText : "no se ha podido obtener los datos de la API";
            throw new Error(`Error ${response.status}: ${errorMessage}`);
        }
        const data = await response.json();
        const { current, location } = data;
        weatherWidget.innerHTML = renderWeather(current, location);
    } catch (error) {
        const message = document.querySelector("#message-container");
        message.innerHTML = showMessage(error.message, true);
        message.classList.remove("invisible");
    }
}

export { getWeather };