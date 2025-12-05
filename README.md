# Airbnb Clone (v1)

Lightweight scaffold for an Airbnb-style web app. Version one targets guest browsing, login/signup, and basic booking API hooks.

## Structure
- `frontend/`: React + Vite scaffold with placeholder pages for login and signup.
- `backend/`: Express API starter with auth and properties route stubs.

## Getting Started
```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run dev
```

## Env
Create a `.env` in `backend/`:
```
PORT=4000
JWT_SECRET=dev-secret
```

## Scripts (from each package)
- Frontend: `npm run dev` (Vite)
- Backend: `npm run dev` (nodemon), `npm start`

