"""
Backend regression tests for Luma Studio mini-CRM.
Covers:
- Health
- Auth (login / me / logout / cookies)
- Public lead creation
- Admin lead list / stats / filter / search
- Lead status update (valid + invalid)
- Notes add / delete
- Lead delete
- 401 enforcement & invalid ObjectId 400 handling
"""
import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # Fallback to public frontend env (we read it from the file because backend container
    # does not always export REACT_APP_BACKEND_URL into shell).
    try:
        with open("/app/frontend/.env") as fh:
            for line in fh:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip()
                    break
    except FileNotFoundError:
        pass
BASE_URL = (BASE_URL or "http://localhost:8001").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@lumastudio.com"
ADMIN_PASSWORD = "Admin@12345"


# ---------- Fixtures ----------
@pytest.fixture(scope="session")
def public_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=15)
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    # Make sure cookies were set
    assert "access_token" in s.cookies.get_dict(), f"access_token cookie missing. Cookies: {s.cookies.get_dict()}"
    return s


@pytest.fixture(scope="session")
def seeded_lead(admin_client, public_client):
    """Create a fresh lead via public endpoint and return its id."""
    payload = {
        "name": "TEST_Regression User",
        "email": "TEST_regression@example.com",
        "phone": "+1-555-0100",
        "company": "TEST Co",
        "service": "Branding",
        "budget": "$5k-10k",
        "message": "TEST regression lead seed.",
    }
    r = public_client.post(f"{API}/leads", json=payload, timeout=15)
    assert r.status_code == 201, r.text
    lead = r.json()
    yield lead
    # Teardown
    try:
        admin_client.delete(f"{API}/leads/{lead['id']}", timeout=10)
    except Exception:
        pass


# ---------- Health ----------
class TestHealth:
    def test_root(self, public_client):
        r = public_client.get(f"{API}/", timeout=10)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# ---------- Auth ----------
class TestAuth:
    def test_login_success_sets_cookies(self, public_client):
        s = requests.Session()
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"
        assert "id" in data and isinstance(data["id"], str)
        cookies = s.cookies.get_dict()
        assert "access_token" in cookies, f"access_token cookie missing: {cookies}"
        assert "refresh_token" in cookies, f"refresh_token cookie missing: {cookies}"

    def test_login_invalid_password(self, public_client):
        r = public_client.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"}, timeout=10)
        assert r.status_code == 401

    def test_login_unknown_user(self, public_client):
        r = public_client.post(f"{API}/auth/login", json={"email": "nope@example.com", "password": "whatever"}, timeout=10)
        assert r.status_code == 401

    def test_me_with_cookies(self, admin_client):
        r = admin_client.get(f"{API}/auth/me", timeout=10)
        assert r.status_code == 200
        d = r.json()
        assert d["email"] == ADMIN_EMAIL
        assert d["role"] == "admin"

    def test_me_unauthenticated(self, public_client):
        s = requests.Session()
        r = s.get(f"{API}/auth/me", timeout=10)
        assert r.status_code == 401

    def test_logout_clears_cookies(self):
        s = requests.Session()
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=10)
        assert r.status_code == 200
        r2 = s.post(f"{API}/auth/logout", timeout=10)
        assert r2.status_code == 200
        # After logout, /me should be unauthorized
        r3 = s.get(f"{API}/auth/me", timeout=10)
        assert r3.status_code == 401


# ---------- Leads: Public Create ----------
class TestLeadCreatePublic:
    def test_create_lead_minimal(self, public_client):
        payload = {
            "name": "TEST_Minimal",
            "email": "TEST_min@example.com",
            "message": "Hello",
        }
        r = public_client.post(f"{API}/leads", json=payload, timeout=15)
        assert r.status_code == 201
        d = r.json()
        assert d["name"] == "TEST_Minimal"
        # Backend lowercases emails on save (verified intentional behaviour)
        assert d["email"] == "test_min@example.com"
        assert d["status"] == "new"
        assert d["notes"] == []
        assert "id" in d and len(d["id"]) > 0
        assert "created_at" in d and "updated_at" in d
        # Cleanup (need admin)
        s = requests.Session()
        s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=10)
        s.delete(f"{API}/leads/{d['id']}", timeout=10)

    def test_create_lead_full_persists(self, public_client, admin_client):
        payload = {
            "name": "TEST_Full",
            "email": "TEST_full@example.com",
            "phone": "+1-555-1234",
            "company": "Acme",
            "service": "Web Design",
            "budget": "$10k+",
            "message": "Full lead",
        }
        r = public_client.post(f"{API}/leads", json=payload, timeout=15)
        assert r.status_code == 201
        lead = r.json()
        # GET to verify persistence
        r2 = admin_client.get(f"{API}/leads/{lead['id']}", timeout=10)
        assert r2.status_code == 200
        got = r2.json()
        assert got["name"] == payload["name"]
        assert got["phone"] == payload["phone"]
        assert got["company"] == payload["company"]
        assert got["service"] == payload["service"]
        assert got["budget"] == payload["budget"]
        # Cleanup
        admin_client.delete(f"{API}/leads/{lead['id']}", timeout=10)

    def test_create_lead_invalid_email(self, public_client):
        r = public_client.post(
            f"{API}/leads",
            json={"name": "x", "email": "not-an-email", "message": "hi"},
            timeout=10,
        )
        assert r.status_code == 422

    def test_create_lead_missing_fields(self, public_client):
        r = public_client.post(f"{API}/leads", json={"email": "x@y.com"}, timeout=10)
        assert r.status_code == 422


# ---------- Leads: Auth Enforcement ----------
class TestLeadsAuthEnforcement:
    def test_list_leads_unauth(self):
        r = requests.get(f"{API}/leads", timeout=10)
        assert r.status_code == 401

    def test_stats_unauth(self):
        r = requests.get(f"{API}/leads/stats", timeout=10)
        assert r.status_code == 401

    def test_patch_status_unauth(self):
        r = requests.patch(f"{API}/leads/507f1f77bcf86cd799439011/status", json={"status": "new"}, timeout=10)
        assert r.status_code == 401

    def test_delete_lead_unauth(self):
        r = requests.delete(f"{API}/leads/507f1f77bcf86cd799439011", timeout=10)
        assert r.status_code == 401


# ---------- Leads: Admin Listing / Filter / Search ----------
class TestLeadsListing:
    def test_list_returns_array(self, admin_client, seeded_lead):
        r = admin_client.get(f"{API}/leads", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        assert any(it["id"] == seeded_lead["id"] for it in items)

    def test_filter_by_status_new(self, admin_client, seeded_lead):
        r = admin_client.get(f"{API}/leads", params={"status": "new"}, timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert all(it["status"] == "new" for it in items)

    def test_filter_invalid_status_returns_all(self, admin_client, seeded_lead):
        # Implementation ignores invalid status (LEAD_STATUSES check) → returns all
        r = admin_client.get(f"{API}/leads", params={"status": "garbage"}, timeout=15)
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_search_q_matches_email(self, admin_client, seeded_lead):
        r = admin_client.get(f"{API}/leads", params={"q": "TEST_regression"}, timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert any(it["id"] == seeded_lead["id"] for it in items)

    def test_search_q_no_match(self, admin_client):
        r = admin_client.get(f"{API}/leads", params={"q": "zzz_nomatch_xyz_unlikely"}, timeout=15)
        assert r.status_code == 200
        assert r.json() == [] or all("zzz_nomatch_xyz_unlikely" not in it.get("email", "") for it in r.json())


# ---------- Stats ----------
class TestLeadsStats:
    def test_stats_shape(self, admin_client, seeded_lead):
        r = admin_client.get(f"{API}/leads/stats", timeout=15)
        assert r.status_code == 200
        d = r.json()
        for k in ["total", "new", "contacted", "converted", "this_week", "conversion_rate"]:
            assert k in d, f"missing key {k}"
        assert isinstance(d["total"], int)
        assert isinstance(d["new"], int)
        assert d["total"] >= 1  # we have at least the seeded lead
        assert d["total"] == d["new"] + d["contacted"] + d["converted"]


# ---------- Status update ----------
class TestLeadStatusUpdate:
    def test_update_status_to_contacted_persists(self, admin_client, seeded_lead):
        r = admin_client.patch(f"{API}/leads/{seeded_lead['id']}/status", json={"status": "contacted"}, timeout=15)
        assert r.status_code == 200
        assert r.json()["status"] == "contacted"
        # Verify via GET
        r2 = admin_client.get(f"{API}/leads/{seeded_lead['id']}", timeout=10)
        assert r2.status_code == 200
        assert r2.json()["status"] == "contacted"

    def test_update_status_invalid(self, admin_client, seeded_lead):
        r = admin_client.patch(f"{API}/leads/{seeded_lead['id']}/status", json={"status": "bogus"}, timeout=10)
        assert r.status_code == 400

    def test_update_status_invalid_object_id(self, admin_client):
        r = admin_client.patch(f"{API}/leads/not-an-objectid/status", json={"status": "new"}, timeout=10)
        assert r.status_code == 400

    def test_update_status_nonexistent(self, admin_client):
        # valid ObjectId format but not in DB
        r = admin_client.patch(f"{API}/leads/507f1f77bcf86cd799439011/status", json={"status": "new"}, timeout=10)
        assert r.status_code == 404


# ---------- Notes ----------
class TestLeadNotes:
    def test_add_and_delete_note(self, admin_client, seeded_lead):
        r = admin_client.post(f"{API}/leads/{seeded_lead['id']}/notes", json={"body": "first note"}, timeout=15)
        assert r.status_code == 200
        lead = r.json()
        assert len(lead["notes"]) >= 1
        note = next(n for n in lead["notes"] if n["body"] == "first note")
        assert "id" in note and "author" in note and "created_at" in note

        # Delete the note
        r2 = admin_client.delete(f"{API}/leads/{seeded_lead['id']}/notes/{note['id']}", timeout=15)
        assert r2.status_code == 200
        after = r2.json()
        assert all(n["id"] != note["id"] for n in after["notes"])

    def test_add_note_invalid_object_id(self, admin_client):
        r = admin_client.post(f"{API}/leads/bad-id/notes", json={"body": "hi"}, timeout=10)
        assert r.status_code == 400

    def test_add_note_nonexistent_lead(self, admin_client):
        r = admin_client.post(f"{API}/leads/507f1f77bcf86cd799439011/notes", json={"body": "hi"}, timeout=10)
        assert r.status_code == 404


# ---------- Delete lead ----------
class TestLeadDelete:
    def test_delete_lead_invalid_id(self, admin_client):
        r = admin_client.delete(f"{API}/leads/garbage", timeout=10)
        assert r.status_code == 400

    def test_delete_lead_not_found(self, admin_client):
        r = admin_client.delete(f"{API}/leads/507f1f77bcf86cd799439011", timeout=10)
        assert r.status_code == 404

    def test_delete_lead_success_and_get_returns_404(self, admin_client, public_client):
        # Create one
        r = public_client.post(
            f"{API}/leads",
            json={"name": "TEST_Del", "email": "TEST_del@example.com", "message": "x"},
            timeout=10,
        )
        assert r.status_code == 201
        lid = r.json()["id"]
        r2 = admin_client.delete(f"{API}/leads/{lid}", timeout=10)
        assert r2.status_code == 200
        assert r2.json().get("success") is True
        r3 = admin_client.get(f"{API}/leads/{lid}", timeout=10)
        assert r3.status_code == 404


# ---------- Invalid ObjectId on GET single ----------
class TestInvalidObjectId:
    def test_get_lead_bad_id(self, admin_client):
        r = admin_client.get(f"{API}/leads/not-valid", timeout=10)
        assert r.status_code == 400
