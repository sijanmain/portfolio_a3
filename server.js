const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let forecasts = [
  {
    id: 1,
    city: "London",
    temperature: 18,
    condition: "Cloudy",
    humidity: 70,
    windSpeed: 12
  },
  {
    id: 2,
    city: "Kathmandu",
    temperature: 27,
    condition: "Sunny",
    humidity: 45,
    windSpeed: 8
  },
  {
    id: 3,
    city: "Sydney",
    temperature: 31,
    condition: "Hot",
    humidity: 50,
    windSpeed: 10
  }
];

let nextId = 4;

// Home route
app.get('/', (req, res) => {
  res.send('WeatherCast API is running');
});

/**
 * @api {get} /forecasts Display all forecasts
 * @apiName GetAllForecasts
 * @apiGroup Forecasts
 *
 * @apiSuccess {Object[]} forecasts List of all forecasts.
 * @apiSuccess {Number} forecasts.id Forecast ID.
 * @apiSuccess {String} forecasts.city City name.
 * @apiSuccess {Number} forecasts.temperature Temperature in Celsius.
 * @apiSuccess {String} forecasts.condition Weather condition.
 * @apiSuccess {Number} forecasts.humidity Humidity percentage.
 * @apiSuccess {Number} forecasts.windSpeed Wind speed.
 */
app.get('/forecasts', (req, res) => {
  res.json(forecasts);
});

/**
 * @api {get} /forecasts/hot Display hot forecasts
 * @apiName GetHotForecasts
 * @apiGroup Forecasts
 *
 * @apiDescription Returns forecasts where temperature is greater than or equal to 30°C.
 *
 * @apiSuccess {Object[]} forecasts List of hot forecasts.
 */
app.get('/forecasts/hot', (req, res) => {
  const hotForecasts = forecasts.filter(f => f.temperature >= 30);
  res.json(hotForecasts);
});

/**
 * @api {get} /forecasts/city/:city Display forecasts by city
 * @apiName GetForecastsByCity
 * @apiGroup Forecasts
 *
 * @apiParam {String} city City name.
 *
 * @apiSuccess {Object[]} forecasts List of forecasts for the selected city.
 */
app.get('/forecasts/city/:city', (req, res) => {
  const city = req.params.city.toLowerCase();
  const filtered = forecasts.filter(f => f.city.toLowerCase() === city);
  res.json(filtered);
});

/**
 * @api {get} /forecasts/:id Read a specific forecast
 * @apiName GetForecastById
 * @apiGroup Forecasts
 *
 * @apiParam {Number} id Forecast unique ID.
 *
 * @apiSuccess {Number} id Forecast ID.
 * @apiSuccess {String} city City name.
 * @apiSuccess {Number} temperature Temperature in Celsius.
 * @apiSuccess {String} condition Weather condition.
 * @apiSuccess {Number} humidity Humidity percentage.
 * @apiSuccess {Number} windSpeed Wind speed.
 *
 * @apiError NotFound The forecast was not found.
 */
app.get('/forecasts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const forecast = forecasts.find(f => f.id === id);

  if (!forecast) {
    return res.status(404).json({ message: 'Forecast not found' });
  }

  res.json(forecast);
});

/**
 * @api {post} /forecasts Create a new forecast
 * @apiName CreateForecast
 * @apiGroup Forecasts
 *
 * @apiBody {String} city City name.
 * @apiBody {Number} temperature Temperature in Celsius.
 * @apiBody {String} condition Weather condition.
 * @apiBody {Number} humidity Humidity percentage.
 * @apiBody {Number} windSpeed Wind speed.
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Object} forecast Created forecast object.
 */
app.post('/forecasts', (req, res) => {
  const { city, temperature, condition, humidity, windSpeed } = req.body;

  if (
    !city ||
    temperature === undefined ||
    !condition ||
    humidity === undefined ||
    windSpeed === undefined
  ) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const newForecast = {
    id: nextId++,
    city,
    temperature,
    condition,
    humidity,
    windSpeed
  };

  forecasts.push(newForecast);

  res.status(201).json({
    message: 'Forecast created successfully',
    forecast: newForecast
  });
});

/**
 * @api {put} /forecasts/:id Update an existing forecast
 * @apiName UpdateForecast
 * @apiGroup Forecasts
 *
 * @apiParam {Number} id Forecast unique ID.
 *
 * @apiBody {String} city City name.
 * @apiBody {Number} temperature Temperature in Celsius.
 * @apiBody {String} condition Weather condition.
 * @apiBody {Number} humidity Humidity percentage.
 * @apiBody {Number} windSpeed Wind speed.
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Object} forecast Updated forecast object.
 *
 * @apiError NotFound The forecast was not found.
 */
app.put('/forecasts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = forecasts.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Forecast not found' });
  }

  const { city, temperature, condition, humidity, windSpeed } = req.body;

  if (
    !city ||
    temperature === undefined ||
    !condition ||
    humidity === undefined ||
    windSpeed === undefined
  ) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  forecasts[index] = {
    id,
    city,
    temperature,
    condition,
    humidity,
    windSpeed
  };

  res.json({
    message: 'Forecast updated successfully',
    forecast: forecasts[index]
  });
});

/**
 * @api {delete} /forecasts/:id Delete an existing forecast
 * @apiName DeleteForecast
 * @apiGroup Forecasts
 *
 * @apiParam {Number} id Forecast unique ID.
 *
 * @apiSuccess {String} message Success message.
 *
 * @apiError NotFound The forecast was not found.
 */
app.delete('/forecasts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = forecasts.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Forecast not found' });
  }

  forecasts.splice(index, 1);

  res.json({ message: 'Forecast deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`WeatherCast API running on http://localhost:${PORT}`);
});