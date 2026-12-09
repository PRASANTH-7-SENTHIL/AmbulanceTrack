import os
from pathlib import Path
import requests
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from project root .env
ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

FIREBASE_URL = os.getenv(
    "FIREBASE_URL",
    "https://ambulance-dashboard-a2d05-default-rtdb.asia-southeast1.firebasedatabase.app",
).rstrip("/")
BACKEND_HOST = os.getenv("BACKEND_HOST", "127.0.0.1")
BACKEND_PORT = int(os.getenv("BACKEND_PORT", "8000"))

app = Flask(__name__)
CORS(app)


@app.route("/api/health", methods=["GET"])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "ok",
        "firebase_configured": bool(FIREBASE_URL),
    })


@app.route("/api/sensors", methods=["GET"])
def get_sensors():
    """Proxy weather sensor readings from Firebase Realtime Database."""
    try:
        resp = requests.get(f"{FIREBASE_URL}/.json", timeout=5)
        resp.raise_for_status()
        data = resp.json()
        if not data:
            return jsonify({"online": False, "data": None, "error": "No data"}), 200
        return jsonify({"online": True, "data": data}), 200
    except Exception as exc:
        return jsonify({"online": False, "data": None, "error": str(exc)}), 200


if __name__ == "__main__":
    app.run(host=BACKEND_HOST, port=BACKEND_PORT, debug=False)
