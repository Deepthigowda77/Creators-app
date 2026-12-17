## Demo rules (mock backend, see src/lib/validators.js)
- Email starting with "new" (e.g. new.creator@example.com) -> Create password flow. Any other email -> Log in flow.
- Existing-account password: Password@1 (anything else shows "Incorrect password")
- OTP code: 482916 (anything else shows "Incorrect code")
- Taken usernames: admin, creators, aanya
- Weak password example: weak123
- Photo upload: PNG/JPG only, max 5MB
