export async function fetchWeather(city) {
  const encodedCity = encodeURIComponent(city.trim());
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedCity}/next7days?unitGroup=metric&elements=conditions%2Cdatetime%2Cicon%2CresolvedAddress%2Ctemp%2Ctempmax%2Ctempmin&include=days%2Ccurrent%2Calerts&iconSet=icons2&contentType=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return await response.json();
}
