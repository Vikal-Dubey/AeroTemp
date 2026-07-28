import requests
from config import API_KEY, CITY

def fetchWeatherData(city=None):
    if not city:
        city = CITY
    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appId={API_KEY}"
    response = requests.get(url)

    if response.status_code == 200:
        return response.json()
    else:
        return {'error': 'Failed to fetch weather data'}