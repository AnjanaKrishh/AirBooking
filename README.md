# AirBooking – Flight Booking System

A full-stack flight booking application built using Django REST Framework. It allows users to register, log in after admin approval, search flights, book seats, and manage their bookings.

## Features

- User registration and JWT authentication
- Admin approval and rejection of user accounts
- Flight listing, search, and filtering
- Flight details and availability
- Seat booking and automatic price calculation
- View and cancel personal bookings
- Admin flight status management
- Django Admin dashboard

## Technology Stack

- Python
- Django
- Django REST Framework
- SQLite
- Simple JWT Authentication
- REST API
- Git and GitHub

## Installation and Setup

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

7. Start the development server:

   ```bash
   python manage.py runserver
   ```

8. Open `http://127.0.0.1:8000/`.

## API Endpoints

### Authentication

| Method | Endpoint |
|---|---|
| POST | `/api/auth/register/` |
| POST | `/api/auth/login/` |
| POST | `/api/auth/token/refresh/` |
| GET | `/api/auth/profile/` |

### Flights

| Method | Endpoint |
|---|---|
| GET | `/api/flights/` |
| GET | `/api/flights/search/` |
| GET | `/api/flights/{id}/` |
| GET | `/api/flights/admin/` |
| PUT | `/api/flights/admin/{id}/status/` |

### Bookings

| Method | Endpoint |
|---|---|
| POST | `/api/bookings/` |
| GET | `/api/bookings/` |
| GET | `/api/bookings/{id}/` |
| POST | `/api/bookings/{id}/cancel/` |

### Admin – User Management

| Method | Endpoint |
|---|---|
| GET | `/api/auth/admin/users/pending/` |
| POST | `/api/auth/admin/users/{id}/approve/` |
| POST | `/api/auth/admin/users/{id}/reject/` |

## Authentication

Protected endpoints require a JWT access token.

Add the following header:

`Authorization: Bearer <access_token>`

## Database

SQLite is used as the default development database. Migrations are included in the repository.

## Author

Anjana Krishnakrishna

GitHub: https://github.com/AnjanaKrishh