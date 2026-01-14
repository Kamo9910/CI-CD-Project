import dotenv from 'dotenv';
import express from 'express';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.WEATHER_API_KEY; // Ensure you have your API key in a .env file

app.get('/weather', async (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.status(400).send({ error: 'City parameter is required' });
    };

    try {
        const response = await axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`, {
            params: {
                q : city,
                appid: API_KEY,
                units: 'metric'
            }
        }
        );
        const { temp, humidity } = response.data.main;
        const description = response.data.weather[0].description;
        res.send(`Temperature: ${temp}°C, Humidity: ${humidity}%, Description: ${description}`);
    } catch (error) {
        res.status(500).send({ error: 'Error fetching weather data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});