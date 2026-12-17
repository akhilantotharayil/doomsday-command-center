"""Doomsday Command Center — Phase 1 application."""
import os
import time
from datetime import datetime, timezone

from flask import Flask, jsonify, render_template

def create_app():
    app = Flask(__name__)
    started = time.monotonic()
    version = os.environ.get("APP_VERSION", "0.1.0")

    @app.after_request
    def response_headers(response):
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Content-Security-Policy"] = (
            "default-src 'self'; script-src 'self'; style-src 'self'; "
            "img-src 'self' data:; font-src 'self'; connect-src 'self'; "
            "base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
        )
        if response.mimetype == "application/json":
            response.headers["Cache-Control"] = "no-store"
        return response

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.get("/health")
    def health():
        return jsonify(status="healthy"), 200

    @app.get("/api/status")
    def status():
        return jsonify(
            status="healthy",
            service="doomsday-command-center",
            version=version,
            worker_uptime_seconds=int(time.monotonic() - started),
            timestamp=datetime.now(timezone.utc).isoformat(),
        )

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=False)
