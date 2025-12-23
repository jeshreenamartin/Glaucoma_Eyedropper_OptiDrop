from flask import Flask, request, session, jsonify, Response
from flask_cors import CORS
import cv2

from database import get_db, init_db
from detection import detect_and_display
from logging_utils import log_event

app = Flask(__name__)
app.secret_key = "secret123"

# Allow React (localhost:5173) to talk to Flask (localhost:5000)
CORS(app, supports_credentials=True)

# Initialize DB
init_db()

# Camera
camera = cv2.VideoCapture(0)

# ---------------- AUTH ROUTES ----------------


def register():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    conn = get_db()
    cur = conn.cursor()

    try:
        cur.execute(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            (username, password),
        )
        conn.commit()
        return jsonify({"success": True})
    except:
        return jsonify({"success": False, "message": "Username already exists"})


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (username, password),
    )
    user = cur.fetchone()

    if user:
        session["user"] = username
        return jsonify({"success": True, "username": username})

    return jsonify({"success": False, "message": "Invalid credentials"})


@app.route("/api/logout", methods=["POST"])
def logout():
    session.pop("user", None)
    return jsonify({"success": True})


@app.route("/api/check-auth")
def check_auth():
    if "user" in session:
        return jsonify({"loggedIn": True, "username": session["user"]})
    return jsonify({"loggedIn": False})


# ---------------- DASHBOARD ----------------

@app.route("/api/dashboard")
def dashboard():
    if "user" not in session:
        return jsonify({"error": "Unauthorized"}), 401

    return jsonify({
        "username": session["user"],
        "medication_adherence": "92%",
        "battery_level": "85%",
        "medication_level": "60%"
    })


# ---------------- VIDEO STREAM ----------------

def gen_frames():
    while True:
        success, frame = camera.read()
        if not success:
            break

        frame, status = detect_and_display(frame)

        if status and "user" in session:
            log_event(session["user"], status)

        _, buffer = cv2.imencode(".jpg", frame)
        frame_bytes = buffer.tobytes()

        yield (
            b"--frame\r\n"
            b"Content-Type: image/jpeg\r\n\r\n" + frame_bytes + b"\r\n"
        )


@app.route("/video_feed")
def video_feed():
    return Response(
        gen_frames(),
        mimetype="multipart/x-mixed-replace; boundary=frame"
    )


# ---------------- RUN ----------------

if __name__ == "__main__":
    app.run(debug=True)
