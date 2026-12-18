import './styles/main.css';
import { fetchWeather } from './weatherApi.js';
import { processWeatherData } from './weatherMapper.js';

const form = document.querySelector('form');

let currentWeatherData = null;
const currentUnit = 'C';

const rawData = await fetchWeather('aarau');
currentWeatherData = processWeatherData(rawData);
console.log(currentWeatherData);

/*function switchUnit() {
  currentUnit = currentUnit === 'C' ? 'F' : 'C';
  if (currentWeatherData) {
    renderPage(currentWeatherData, currentUnit);
  }
}*/
