# Clinic REST API starter

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Health check: `GET http://localhost:3000/api/health`

This backend starter includes Helmet, CORS, JSON parsing, request logging, JWT authentication middleware and role guards. It intentionally does not include a real login endpoint, database, patient data model or token issuer. Add those before connecting production accounts.

**Security:** the example JWT middleware is a starting point only. In production, use a well-managed identity provider or secure credential flow, rotate signing keys, validate issuer/audience, use short-lived access tokens and refresh-token rotation, rate-limit authentication endpoints, validate all request bodies, and apply clinic/tenant and patient-record authorization on every query. Role checks alone are not enough to protect health records.
