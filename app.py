from flask import Flask, send_file, jsonify, request, render_template
from fetch_data import fetchWeatherData
from process_data import process_weather_data
from config import CSV_FILE, EXCEL_FILE, XML_FILE
from convert_data import convert_to_xml, convert_to_csv, convert_to_excel

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/get_weather_data', methods=['GET'])
def get_weather_data():
    # fetch city parameter if passed, otherwise none
    city = request.args.get('city')
    # fetch the row weather data from openweather api
    raw_data = fetchWeatherData(city)

    # process data to clear version
    processedData = process_weather_data(raw_data)
    if 'error' in processedData:
        return jsonify(processedData), 400

    # save data in csv, excel and xml
    csv_file = convert_to_csv(processedData)
    excel_file = convert_to_excel(processedData)
    xml_file = convert_to_xml(processedData)

    # Convert processed dataframe to dict
    data_dict = processedData.to_dict(orient='records')[0]
    
    # Enrich with extra details from raw data for visual representation
    data_dict['WindSpeed'] = raw_data.get('wind', {}).get('speed', 0)
    data_dict['Pressure'] = raw_data.get('main', {}).get('pressure', 0)
    data_dict['WeatherMain'] = raw_data.get('weather', [{}])[0].get('main', 'Clouds')

    return jsonify({
        'message' : "Weather data fetched and processed successfully",
        'csv_file' : csv_file,
        'excel_file' : excel_file,
        'xml_file' : xml_file,
        'data': data_dict
     })

@app.route("/download_csv", methods=["GET"])
def download_csv():
    return send_file(CSV_FILE, as_attachment = True)

@app.route("/download_excel", methods=["GET"])
def download_excel():
    return send_file(EXCEL_FILE, as_attachment = True)

@app.route("/download_xml", methods=["GET"])
def download_xml():
    return send_file(XML_FILE, as_attachment = True)

if __name__ == "__main__":
    app.run(debug=True)