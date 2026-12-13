# AirBooking – Flight Booking System

A full-stack flight booking application developed using **Django REST Framework** and **React**. The application allows users to register, search flights, book tickets, and manage their bookings. Administrators can approve users and manage flight information.

## Technologies Used

**Backend**
- Python
- Django
- Django REST Framework
- SQLite
- JWT Authentication

**Frontend**
- React.js
- Vite
- Axios
- React Router DOM
- CSS

## Features

### User
- User registration and login
- Admin approval before account access
- JWT authentication
- Search flights by departure, arrival, and date
- Check available seats and ticket prices
- Book flight tickets
- View booking history
- Cancel bookings

### Admin
- View pending user registrations
- Approve or reject users
- View available flights
- Update flight status

## Project Structure

```text
AirBooking/
│
├── accounts/
├── bookings/
├── flights/
├── config/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── index.html
│
├── manage.py
├── requirements.txt
├── api.http
├── .env
└── README.md
```

## Backend Setup

1. Clone the repository:

```bash
git clone https://github.com/AnjanaKrishh/AirBooking.git
cd AirBooking
```

2. Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the project root and add:

```env
SECRET_KEY=your_django_secret_key
```

5. Apply migrations:

```bash
python manage.py migrate
```

6. Create an admin account:

```bash
python manage.py createsuperuser
```

7. Start the Django server:

```bash
python manage.py runserver
```

Backend runs at `http://127.0.0.1:8000/`.

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173/`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | User registration |
| POST | `/api/auth/login/` | User login |
| POST | `/api/auth/token/refresh/` | Refresh JWT token |
| GET | `/api/auth/profile/` | View user profile |
| GET | `/api/auth/admin/users/pending/` | View pending users |
| POST | `/api/auth/admin/users/{id}/approve/` | Approve user |
| POST | `/api/auth/admin/users/{id}/reject/` | Reject user |
| GET | `/api/flights/` | List flights |
| GET | `/api/flights/search/` | Search flights |
| GET | `/api/flights/{id}/` | Flight details |
| GET | `/api/flights/admin/` | Admin flight list |
| PUT | `/api/flights/admin/{id}/status/` | Update flight status |
| POST | `/api/bookings/` | Create booking |
| GET | `/api/bookings/my-trips/` | View my bookings |
| GET | `/api/bookings/{id}/` | Booking details |
| POST | `/api/bookings/{id}/cancel/` | Cancel booking |

## Authentication

The application uses JWT authentication.

Include the access token in protected API requests:

```text
Authorization: Bearer <access_token>
```

## GitHub Repository

[https://github.com/AnjanaKrishh/AirBooking](https://github.com/AnjanaKrishh/AirBooking)

## Author

Anjanakrishna P. S.
