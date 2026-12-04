import { request } from "./api.js";

const actualiserBtn = document.getElementById('Actualiser-btn');
const cityInput = document.getElementById('city-input');
const cityError = document.getElementById('city-error')
const vent = document.getElementById('vent');
const Precipitations = document.getElementById('Precipitations');
const degree = document.getElementById('degree');
const advice = document.getElementById('advice');
const weatherLoading = document.getElementById('weather-loading');
const weatherError = document.getElementById('weather-error');

actualiserBtn.addEventListener("click", async function loadWeather() {
    const city = cityInput.value.trim();
    if (city === "") {
        cityError.textContent = "Veuillez entrer une ville.";
        return;
    }
    cityError.textContent = "";
    weatherError.textContent = "";
    actualiserBtn.disabled = true;
    try {
        const geoData = await request(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`);
        if (!geoData.results || geoData.results.length === 0) {
            cityError.textContent = "Ville introuvable. Veuillez vérifier le nom de la ville.";
            return;
        };
        const place = geoData.results[0];
        const latitude = place.latitude;
        const longitude = place.longitude;

        const weatherData = await request(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`);
        const current = weatherData.current;
        degree.textContent = `${current.temperature_2m} °C`;
        vent.textContent = `Vent : ${current.wind_speed_10m} km/h`;
        Precipitations.textContent = `Précipitations : ${current.precipitation} mm`;

        if (current.precipitation > 0) {
            advice.textContent = "Pluie prévue : réduire l'arrosage.";
        } else if (current.temperature_2m >= 30) {
            advice.textContent = "Forte chaleur : surveiller l'hydratation.";
        } else {
            advice.textContent = "Conditions favorables : arrosage habituel.";
        }
    } catch (error) {
        weatherError.textContent = "Impossible de charger la météo. Réessayez.";
    } finally {
        weatherLoading.textContent = "";
        actualiserBtn.disabled = false;
        cityInput.value = "";
        weatherLoading.textContent = "Chargement de la météo...";
    }
});
