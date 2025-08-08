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

Create a `.env` file in the `backend` folder with the following variables:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
BASE_URL=http://localhost:5173
GOOGLE_EMAIL=your_google_account_email
GOOGLE_PASSWORD=your_google_account_password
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