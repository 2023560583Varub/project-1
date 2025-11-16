import os
from flask import Flask, render_template, request, jsonify
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

OWM_API_KEY = os.getenv("OWM_API_KEY")
if not OWM_API_KEY:
    print("Warning: OWM_API_KEY not found. Create a .env file with your OpenWeatherMap API key.")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/weather")
def weather():
    city = request.args.get("city", "")
    if not city:
        return jsonify({"error": "City parameter is required."}), 400
    try:
        # OpenWeatherMap Current Weather API (metric units)
        url = "https://api.openweathermap.org/data/2.5/weather"
        params = {"q": city, "appid": OWM_API_KEY, "units": "metric"}
        resp = requests.get(url, params=params, timeout=10)
        data = resp.json()
        if resp.status_code != 200:
            return jsonify({"error": data.get("message", "Failed to fetch weather")}), resp.status_code
        # Simplify response for frontend
        result = {
            "city": data.get("name"),
            "country": data.get("sys", {}).get("country"),
            "temp_c": data.get("main", {}).get("temp"),
            "feels_like_c": data.get("main", {}).get("feels_like"),
            "humidity": data.get("main", {}).get("humidity"),
            "pressure": data.get("main", {}).get("pressure"),
            "weather_main": data.get("weather", [{}])[0].get("main"),
            "weather_desc": data.get("weather", [{}])[0].get("description"),
            "wind_speed_m_s": data.get("wind", {}).get("speed"),
        }
        return jsonify(result)
    except requests.RequestException as e:
        return jsonify({"error": "Network error: " + str(e)}), 500

if __name__ == "__main__":
    # Helpful for local runs: load .env automatically
    app.run(debug=True)
