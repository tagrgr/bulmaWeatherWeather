module.exports = [
  {
    slug: "berlin",
    name: "Berlin",
    today: { label: "Today", icon: "☁️", summary: "Overcast", maxTempC: 12, maxWindKmh: 18 },
    rightNow: { tempC: 11, windKmh: 10 },
    forecast: [
      { day: "Today", icon: "☀️", minC: 6, maxC: 12 },
      { day: "Mon", icon: "⛅", minC: 5, maxC: 11 },
      { day: "Tue", icon: "🌧️", minC: 4, maxC: 9 },
      { day: "Wed", icon: "🌦️", minC: 3, maxC: 8 },
      { day: "Thu", icon: "🌨️", minC: 1, maxC: 6 },
      { day: "Fri", icon: "☁️", minC: 2, maxC: 7 },
      { day: "Sat", icon: "🌤️", minC: 4, maxC: 10 }
    ]
  },
  {
    slug: "london",
    name: "London",
    today: { label: "Today", icon: "🌧️", summary: "Rain", maxTempC: 10, maxWindKmh: 22 },
    rightNow: { tempC: 8, windKmh: 18 },
    forecast: [
      { day: "Today", icon: "🌧️", minC: 5, maxC: 10 },
      { day: "Mon", icon: "☁️", minC: 6, maxC: 11 },
      { day: "Tue", icon: "🌦️", minC: 4, maxC: 9 },
      { day: "Wed", icon: "🌧️", minC: 3, maxC: 8 },
      { day: "Thu", icon: "⛅", minC: 4, maxC: 10 },
      { day: "Fri", icon: "☁️", minC: 5, maxC: 10 },
      { day: "Sat", icon: "🌤️", minC: 6, maxC: 12 }
    ]
  },
  {
    slug: "paris",
    name: "Paris",
    today: { label: "Today", icon: "🌤️", summary: "Partly Sunny", maxTempC: 14, maxWindKmh: 14 },
    rightNow: { tempC: 12, windKmh: 9 },
    forecast: [
      { day: "Today", icon: "🌤️", minC: 7, maxC: 14 },
      { day: "Mon", icon: "☀️", minC: 8, maxC: 15 },
      { day: "Tue", icon: "⛅", minC: 6, maxC: 13 },
      { day: "Wed", icon: "☁️", minC: 5, maxC: 12 },
      { day: "Thu", icon: "🌦️", minC: 6, maxC: 12 },
      { day: "Fri", icon: "☀️", minC: 7, maxC: 14 },
      { day: "Sat", icon: "🌤️", minC: 8, maxC: 15 }
    ]
  }
];
