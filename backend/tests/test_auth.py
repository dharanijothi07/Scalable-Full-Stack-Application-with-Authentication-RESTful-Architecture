def signup(client, email="test@example.com"):
    return client.post("/api/v1/auth/signup", json={
        "name": "Test User",
        "email": email,
        "password": "StrongPass123"
    })

def test_signup_creates_user(client):
    response = signup(client)
    assert response.status_code == 201
    body = response.json()
    assert body["email"] == "test@example.com"
    assert body["role"] == "user"
    assert "hashed_password" not in body

def test_login_returns_jwt(client):
    signup(client)
    response = client.post("/api/v1/auth/login", json={
        "email": "test@example.com",
        "password": "StrongPass123"
    })
    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert response.json()["access_token"]

def test_current_user_requires_and_accepts_token(client):
    signup(client)
    denied = client.get("/api/v1/auth/me")
    assert denied.status_code == 401
    login = client.post("/api/v1/auth/login", json={
        "email": "test@example.com",
        "password": "StrongPass123"
    })
    token = login.json()["access_token"]
    response = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert response.json()["email"] == "test@example.com"

def test_admin_route_blocks_regular_user(client):
    signup(client)
    login = client.post("/api/v1/auth/login", json={
        "email": "test@example.com",
        "password": "StrongPass123"
    })
    token = login.json()["access_token"]
    response = client.get("/api/v1/admin/users", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 403

def test_signup_validates_password_length(client):
    response = client.post("/api/v1/auth/signup", json={
        "name": "Test User",
        "email": "test@example.com",
        "password": "short"
    })
    assert response.status_code == 422
