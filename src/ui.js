const todayContainer = document.querySelector('.today');
const forecast = document.querySelector('.forecast-week');

const dateFormatter = new Intl.DateTimeFormat('de-CH', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}

function formatTemp(temp, unit = 'C') {
  if (unit === 'F') {
    const fahrenheit = (temp * 9) / 5 + 32;
    return `${Math.round(fahrenheit)}°F`;
  }
  return `${Math.round(temp)}°C`;
}

const iconContext = require.context('./assets/images', false, /\.svg$/);

const weatherIcons = Object.fromEntries(
  iconContext.keys().map((key) => {
    const iconName = key.replace('./', '').replace('.svg', '');
    return [iconName, iconContext(key)];
  })
);

function getWeatherIcon(iconName) {
  return weatherIcons[iconName] || weatherIcons.cloudy;
}

function displayCurrentWeather(location, current, unit) {
  const currentWeather = todayContainer.querySelector('.current-weather');
  const city = document.createElement('h2');
  city.classList.add('current-city');
  city.textContent = location;
  const icon = document.createElement('img');
  icon.classList.add('current-icon');
  icon.src = getWeatherIcon(current.icon);
  icon.alt = current.conditions;
  const temp = document.createElement('p');
  temp.classList.add('current-temp');
  temp.textContent = formatTemp(current.temp, unit);

  currentWeather.replaceChildren(city, icon, temp);
}

function displayForecastToday(day, unit) {
  const forecastToday = todayContainer.querySelector('.forecast-today');
  const today = document.createElement('h2');
  today.classList.add('forecast-today-day');
  today.textContent = 'Today';
  const icon = document.createElement('img');
  icon.classList.add('forecast-today-icon');
  icon.src = getWeatherIcon(day.icon);
  icon.alt = day.conditions;
  const temp = document.createElement('p');
  temp.classList.add('forecast-today-temp');
  temp.textContent = `${formatTemp(day.tempMin, unit)} | ${formatTemp(day.tempMax, unit)}`;

  forecastToday.replaceChildren(today, icon, temp);
}
