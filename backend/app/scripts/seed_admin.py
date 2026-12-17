from sqlalchemy import select
from app.core.config import settings
from app.db.session import SessionLocal
from app.models.user import User
from app.services.auth import create_user

def main():
    db = SessionLocal()
    try:
        email = settings.seed_admin_email.lower()
        existing = db.scalar(select(User).where(User.email == email))
        if existing:
            print(f"Admin already exists: {email}")
            return
        if len(settings.seed_admin_password) < 12:
            raise SystemExit("SEED_ADMIN_PASSWORD must be at least 12 characters")
        create_user(db, name="System Admin", email=email, password=settings.seed_admin_password, role="admin")
        print(f"Created admin account: {email}")
    finally:
        db.close()

if __name__ == "__main__":
    main()
