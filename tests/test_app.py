import unittest
from app import create_app

class AppTests(unittest.TestCase):
    def setUp(self):
        self.client = create_app().test_client()

    def test_index(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"DOOMSDAY", response.data)

    def test_health(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json(), {"status": "healthy"})
        self.assertEqual(response.headers["Cache-Control"], "no-store")

    def test_status(self):
        response = self.client.get("/api/status")
        data = response.get_json()
        self.assertEqual(response.status_code, 200)
        self.assertEqual(data["status"], "healthy")
        self.assertGreaterEqual(data["worker_uptime_seconds"], 0)
        self.assertTrue(data["version"])
        self.assertTrue(data["timestamp"])

    def test_security_headers(self):
        response = self.client.get("/")
        self.assertEqual(response.headers["X-Content-Type-Options"], "nosniff")
        self.assertEqual(response.headers["X-Frame-Options"], "DENY")

    def test_unknown_path(self):
        self.assertEqual(self.client.get("/invalid").status_code, 404)

if __name__ == "__main__":
    unittest.main()
