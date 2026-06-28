# Piki Ora Medical Centre — Frontend
## ISCG7420 Assignment 2 | React JS

React JS frontend for the Piki Ora Medical Centre appointment booking system.

**Live URL:** https://piki-ora-medical-centre-frontend.vercel.app

**Backend repo:** https://github.com/RogerStanley6090/piki-ora-medical-centre

---

## Tech Stack

- React JS (Create React App)
- React Bootstrap
- React Router v7
- Axios

---

## Features

**Patients:**
- Register / Login
- Browse available doctors
- Book an appointment from available slots
- View and cancel own appointments

**Admin staff:**
- Manage doctors (add, edit, delete)
- Manage appointment slots (add, delete)
- View and delete all appointments
- View and delete patient accounts

---

## Setup

```bash
npm install
npm start
```

Frontend runs at: http://localhost:3000

The app connects to the backend at:
`https://piki-ora-medical-centre.onrender.com/api/`

To use a local backend instead, create a `.env` file:
```
REACT_APP_API_URL=http://localhost:8000/api
```

---

## Login Credentials (Demo)

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | Admin123! |
| Patient | Register a new account | — |
