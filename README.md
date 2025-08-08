# Project Setup

## Structure
```
project/
├── backend/
├── frontend/
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies for both folders:
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

## Environment Setup

Please ensure two actor authentication is enabled in your google account
and generate an app password for it

Create a `.env` file in the `backend` folder with the following variables:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
BASE_URL=http://localhost:5173
EMAIL=your_google_account_email
PASSWORD=your_google_account_app_password
```

## Running the Application

### Frontend
```bash
cd frontend
npm run dev
```

### Backend
```bash
cd backend
node index.js
```

The frontend will run on `http://localhost:5173` and backend on its configured port.