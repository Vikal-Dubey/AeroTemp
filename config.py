import os

# Manual .env file loader to avoid external dependencies like python-dotenv
env_path = os.path.join(os.path.dirname(__file__), '.env')
if os.path.exists(env_path):
    with open(env_path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#'):
                parts = line.split('=', 1)
                if len(parts) == 2:
                    key = parts[0].strip()
                    val = parts[1].strip().strip('"').strip("'")
                    os.environ[key] = val

API_KEY = os.environ.get('OPENWEATHER_API_KEY', '')
CITY = os.environ.get('WEATHER_CITY', 'Jammu')
CSV_FILE = 'weather_data.csv'
EXCEL_FILE = 'weather_data.xlsx'
XML_FILE = 'weather_data.xml'