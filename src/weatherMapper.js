export function processWeatherData(rawData) {
  return {
    location: rawData.resolvedAddress,
    current: {
      temp: rawData.currentConditions.temp,
      conditions: rawData.currentConditions.conditions,
      icon: rawData.currentConditions.icon,
      time: rawData.currentConditions.datetime,
    },
    days: rawData.days.map((day) => ({
      date: day.datetime,
      temp: day.temp,
      tempMax: day.tempmax,
      tempMin: day.tempmin,
      conditions: day.conditions,
      icon: day.icon,
    })),
  };
}
