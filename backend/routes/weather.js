const express = require("express");
const axios = require("axios");
const router = express.Router();

const cities = {
  mohali: { lat: 30.7046, lon: 76.7179 },
  delhi: { lat: 28.6139, lon: 77.209 },
  mumbai: { lat: 19.076, lon: 72.8777 },
};

router.get("/:city", async (req, res) => {
  const city = req.params.city.toLowerCase();

  if (!cities[city]) {
    return res.status(404).json({ message: "City not supported" });
  }

  const { lat, lon } = cities[city];

  const response = await axios.get(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  );

  res.json({
    city,
    temperature: response.data.current_weather.temperature,
    windSpeed: response.data.current_weather.windspeed,
  });
});

module.exports = router;
