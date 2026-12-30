# Aajaika Website Backend (Spring Boot + Microsoft SQL Server)

Implements the public enquiry, release metadata, and admin management API defined in Section 9 of the Aajaika Promotional Website Specification.

## Endpoints

### Public
- `POST /api/public/enquiries` — Submit a validated contact or demo enquiry (rate-limited).
- `GET /api/public/releases/latest?platform=windows` — Get latest release metadata.
- `GET /api/public/releases` — List published releases.

### Admin (JWT Bearer required except login)
- `POST /api/admin/auth/login` — Authenticate admin user and receive JWT.
- `GET /api/admin/enquiries` — List paginated enquiries (optional `?status=NEW|IN_REVIEW|CONTACTED|CLOSED`).
- `PATCH /api/admin/enquiries/{id}` — Update enquiry status and admin notes (audit-logged).
- `POST /api/admin/releases` — Publish a new release (audit-logged).
- `PATCH /api/admin/releases/{id}` — Update release metadata (audit-logged).

## Local Setup

1. Create a Microsoft SQL Server database:
   ```sql
   CREATE DATABASE aajaika_website;
   ```
2. Configure environment variables (see `.env.example`):
   - `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`
   - `JWT_SECRET` (at least 32 characters)
   - `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`
   - `CORS_ALLOWED_ORIGINS` (e.g., `http://localhost:5173`)
3. Run the server:
   ```bash
   mvn spring-boot:run
   ```
4. In the frontend `.env`, set:
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```
