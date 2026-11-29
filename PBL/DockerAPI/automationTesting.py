from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_root_and_health():
    r_root = client.get("/")
    assert r_root.status_code == 200
    assert r_root.json()["sap_id"] == "590016871"

    r_health = client.get("/health")
    assert r_health.status_code == 200
    assert r_health.json()["status"] == "healthy"


def test_student_crud_lifecycle():
    created = client.post(
        "/students",
        json={"name": "Rohan Verma", "sap_id": "590016999", "branch": "IT"},
    )
    assert created.status_code == 201
    sid = created.json()["id"]

    fetched = client.get(f"/students/{sid}")
    assert fetched.status_code == 200
    assert fetched.json()["name"] == "Rohan Verma"

    updated = client.put(
        f"/students/{sid}",
        json={"name": "Rohan Verma", "sap_id": "590016999", "branch": "CSE"},
    )
    assert updated.status_code == 200
    assert updated.json()["branch"] == "CSE"

    deleted = client.delete(f"/students/{sid}")
    assert deleted.status_code == 200

    missing = client.get(f"/students/{sid}")
    assert missing.status_code == 404
