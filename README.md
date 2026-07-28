# AeroTemp - Atmospheric Intelligence & Export Engine

AeroTemp is a modern, high-fidelity single-page web dashboard that queries real-time atmospheric data via the OpenWeather API, processes it with Pandas, saves structured datasets, and exports them in CSV, Excel (XLSX), and XML formats.

![AeroTemp Dashboard Mockup](https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=1200&q=80)

## Features

- **Premium Glassmorphism Design**: Sleek, immersive UI with backdrop blur filters, glowing borders, and modern typography.
- **Dynamic Sky Styling**: Responsive background shifts and custom animations based on current weather conditions (Clear, Clouds, Rain, Thunderstorm, Snow, Mist).
- **Interactive Station Query**: Live search capabilities for query stations globally.
- **Display Units Selector**: Instant conversion toggle between Metric (°C) and Imperial (°F) units.
- **Multi-Format Export Engine**: One-click generation and downloading of data in CSV, Excel, and XML formats.
- **Robust Microservices Backend**: Built with Python, Flask, and Pandas, ensuring lightweight and robust API processing.

---

## Tech Stack

### Frontend
- **Structure**: Semantic HTML5
- **Styling**: Modern, responsive CSS3 using HSL theme variables
- **Logic**: Vanilla ES6 JavaScript (zero heavy dependencies)
- **Icons**: Lucide Icons CDN

### Backend
- **Framework**: Flask (Python)
- **Data Wrangling**: Pandas
- **Export Formats**: OpenPyXL (Excel), CSV (Pandas), XML (ElementTree)

---

## Directory Structure

```text
weather_api/
│
├── app.py                 # Main Flask server & API endpoints
├── fetch_data.py          # OpenWeather API data fetching module
├── process_data.py        # Pandas telemetry data clearing and dataframes
├── convert_data.py        # Exporters (XML, Excel, CSV converters)
├── config.py              # Configuration tokens and default location
├── requirement.txt        # Backend dependencies
│
├── templates/
│   └── index.html         # Frontend layout template
│
└── static/
    ├── css/
    │   └── style.css      # Core Design System and animations
    └── js/
        └── main.js        # UI controller and API fetch handler
```

---

## Installation & Setup

### 1. Prerequisites
Ensure you have **Python 3.8+** installed.

### 2. Setup Virtual Environment
Run the following commands in the project directory:

```bash
# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirement.txt
# If Flask or Requests are missing:
pip install flask requests
```

### 4. Configuration
Open `config.py` and input your OpenWeather API Key:
```python
API_KEY = 'YOUR_OPENWEATHER_API_KEY'
CITY = 'Jammu' # Default startup city
```

### 5. Running the Application
Start the local server:
```bash
python app.py
```
The application will start running on **`http://127.0.0.1:5000`**.

---

## API Documentation

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Renders the dashboard frontend |
| `/get_weather_data?city=<name>` | `GET` | Fetches, processes, and writes weather data for the specified city (falls back to default configured city if omitted) |
| `/download_csv` | `GET` | Downloads the compiled weather database as a CSV |
| `/download_excel` | `GET` | Downloads the compiled weather database as an Excel spreadsheet |
| `/download_xml` | `GET` | Downloads the compiled weather database as an XML document |

---

## License
MIT License. Feel free to use and adapt this project for your personal or commercial weather data pipelines.
