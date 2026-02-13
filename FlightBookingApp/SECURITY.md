# Security Guidelines 🔒

This file documents security-related hygiene for the project.

1. Secrets & credentials
   - **Never commit secrets** (DB passwords, JWT secrets, API keys) to the repository.
   - Use environment variables for secrets (e.g., JWT_SECRET, DATABASE_PASSWORD, EMAIL_PASSWORD).
   - Add `application.properties.example` with placeholders (no real secrets) for developer convenience.

2. Rotating secrets
   - If a secret is accidentally committed, rotate it immediately (change the password/secret in the relevant system) and remove it from history.

3. Local development
   - Use local environment variables or a local-only properties file not tracked by git for development credentials (e.g., `application-local.properties` and add it to `.gitignore`).

4. Automated checks
   - Add a pre-commit or CI job to scan for accidental secrets (e.g., `detect-secrets` or similar).

5. Responsible disclosure
   - Report any suspected security issue to the repository owner immediately.
