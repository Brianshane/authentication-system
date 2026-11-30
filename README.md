# Authentication System – Backend

A RESTful authentication backend built with **Java 21 and Spring Boot**. The application provides user registration, secure login, JWT-based authentication, protected endpoints, and password reset functionality.

## 1. Technologies Used

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- MySQL
- JWT (JSON Web Tokens)
- BCrypt Password Encoder
- Maven
- Jakarta Bean Validation
- JJWT 0.12.6

## 2. Features

### User Registration
- Register users using their full name, email, and password.
- Validate user input.
- Check for existing email addresses.
- Hash passwords using BCrypt before storing them in the database.

### User Login
- Authenticate users using email and password.
- Verify passwords using BCrypt.
- Generate JWT tokens after successful authentication.
- Return the JWT token and authenticated user's email.

### JWT Authentication
- Authenticate requests using Bearer tokens.
- Validate JWT signatures and expiration.
- Protect endpoints from unauthenticated access.
- Use stateless session management.

### Protected Dashboard
- Provides a protected API endpoint.
- Requires a valid JWT token.
- Returns authenticated dashboard information.

### Password Reset
- Accept password reset requests using registered email addresses.
- Generate cryptographically secure random reset tokens.
- Hash reset tokens using SHA-256 before database storage.
- Set reset token expiration to 15 minutes.
- Validate reset tokens before allowing password changes.
- Hash new passwords using BCrypt.
- Prevent reset token reuse.
- Delete previous reset tokens when generating a new one.

**Development note:** Reset links are currently printed in the backend terminal. Email delivery will be integrated later.

## 3. Project Structure

```text
backend/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/auth_system/demo/
│       │       ├── controller/
│       │       │   ├── RegistrationController.java
│       │       │   ├── LoginController.java
│       │       │   ├── DashboardController.java
│       │       │   └── PasswordResetController.java
│       │       │
│       │       ├── dto/
│       │       │   ├── RegistrationRequest.java
│       │       │   ├── LoginRequest.java
│       │       │   ├── LoginResponse.java
│       │       │   ├── ForgotPasswordRequest.java
│       │       │   └── ResetPasswordRequest.java
│       │       │
│       │       ├── entity/
│       │       │   ├── User.java
│       │       │   └── PasswordResetToken.java
│       │       │
│       │       ├── repository/
│       │       │   ├── UserRepository.java
│       │       │   └── PasswordResetTokenRepository.java
│       │       │
│       │       ├── service/
│       │       │   ├── RegistrationService.java
│       │       │   ├── LoginService.java
│       │       │   └── PasswordResetService.java
│       │       │
│       │       └── security/
│       │           ├── SecurityConfig.java
│       │           ├── PasswordConfig.java
│       │           ├── JwtService.java
│       │           └── JwtAuthenticationFilter.java
│       │
│       └── resources/
│           └── application.properties/
│
├── .env
├── .gitignore
├── pom.xml
└── README.md
```

## 4. Database Configuration

The application uses MySQL.

Create the database:

```sql
CREATE DATABASE auth_system;
```

Configure your database credentials in the backend `.env` file:

```properties
DB_URL=jdbc:mysql://localhost:3306/auth_system
DB_USERNAME=auth_user
DB_PASSWORD=your_database_password
JWT_SECRET=your_base64_encoded_secret
```

Generate a JWT secret using:

```bash
openssl rand -base64 32
```

The application imports environment configuration through `application.properties`.

```properties
spring.config.import=optional:file:.env[.properties]

spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update

jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

server.port=8080
```

**Security:** Never commit `.env` or expose database credentials and JWT secrets. Ensure `.env` is included in `.gitignore`.

## 5. API Endpoints

Base URL:

```text
http://localhost:8080
```

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Not required |
| POST | `/api/auth/login` | Authenticate a user | Not required |
| POST | `/api/auth/forgot-password` | Request password reset | Not required |
| POST | `/api/auth/reset-password` | Reset user password | Not required |
| GET | `/api/dashboard` | Access protected dashboard | JWT required |

### Registration

```json
{
  "fullName": "Test User",
  "email": "test@example.com",
  "password": "TestPassword123"
}
```

### Login

```json
{
  "email": "test@example.com",
  "password": "TestPassword123"
}
```

### Forgot Password

```json
{
  "email": "test@example.com"
}
```

The development reset link is printed in the backend terminal.

### Reset Password

```json
{
  "token": "your-reset-token",
  "newPassword": "NewPassword123"
}
```

### Access Protected Dashboard

```http
GET /api/dashboard
Authorization: Bearer YOUR_JWT_TOKEN
```

## 6. Running the Application

### Prerequisites

- Java 21 or later
- Maven
- MySQL Server
- Git

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Navigate into the backend

```bash
cd backend
```

### Start the application

Using Maven:

```bash
./mvnw spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

## 7. Testing

The backend endpoints have been manually tested using Postman.

Tested functionality includes:

- Successful user registration.
- BCrypt password storage.
- Successful login and JWT generation.
- Access to protected dashboard with a valid token.
- Rejection of unauthenticated dashboard requests.
- Password reset token generation.
- Password reset using a valid token.
- Rejection of old passwords after reset.
- Successful login with the new password.
- Rejection of previously used reset tokens.

## 8. Future Improvements

- Integrate email delivery for password reset links.
- Build the React frontend.
- Add user roles and role-based authorization.
- Implement logout and token revocation.
- Add refresh token functionality.
- Add automated unit and integration tests.
- Improve API exception handling and HTTP status consistency.
- Add password strength validation and rate limiting.

## 9. Author

# Authentication System – Frontend

A responsive authentication frontend built with **React, Vite, and Tailwind CSS**, integrated with a Spring Boot REST API.

The application provides user registration, login, JWT-based authentication, password recovery, and a protected dashboard.

## Technologies Used

- **React** – Building reusable user interface components.
- **Vite** – Frontend development and build tool.
- **Tailwind CSS v4** – Styling and responsive design.
- **React Router DOM** – Client-side routing and navigation.
- **Axios** – Making HTTP requests to the backend API.
- **JavaScript (ES6+)** – Application logic.
- **Session Storage** – Temporarily storing authentication tokens and user information.

## Features

### 1. User Registration

- Allows new users to create accounts.
- Collects full name, email, password, and password confirmation.
- Checks that password and confirmation match.
- Sends registration data to the Spring Boot backend.
- Displays success and error messages.

### 2. User Login

- Authenticates users using email and password.
- Sends credentials to the backend.
- Receives a JWT upon successful authentication.
- Stores the JWT and user information in session storage.
- Redirects authenticated users to the dashboard.

### 3. Forgot Password

- Allows users to request a password reset.
- Accepts the registered email address.
- Sends a request to the backend to generate a reset token.
- Displays feedback after submitting the request.

### 4. Reset Password

- Designed to allow users to set a new password using a reset token.
- Integrates with the backend password-reset endpoint.

### 5. Protected Dashboard

- Accessible to authenticated users.
- Sends the JWT through the Authorization header.
- Retrieves protected information from the backend.
- Displays the authenticated user's email and dashboard message.

### 6. Logout

- Removes the JWT and user information from session storage.
- Clears authentication state.
- Redirects users to the login page.

## Project Structure

```text
src/
│
├── components/
│
├── pages/
│   ├── Register.jsx
│   ├── Login.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   └── Dashboard.jsx
│
├── services/
│   └── api.js
│
├── context/
│   └── AuthContext.jsx
│
├── App.jsx
├── main.jsx
└── index.css
│
├── public/
│
├── package.json
├── vite.config.js
└── README.md
```

## Application Routes

| Route              | Description               |
| ------------------ | ------------------------- |
| `/`                | Redirects to registration |
| `/register`        | User registration         |
| `/login`           | User login                |
| `/forgot-password` | Request password reset    |
| `/reset-password`  | Reset password            |
| `/dashboard`       | Protected dashboard       |

## Backend API Integration

The frontend communicates with the Spring Boot backend running on:

```text
http://localhost:8080
```

### API Endpoints

| Method | Endpoint                    | Purpose                      |
| ------ | --------------------------- | ---------------------------- |
| POST   | `/api/auth/register`        | Register a user              |
| POST   | `/api/auth/login`           | Authenticate a user          |
| POST   | `/api/auth/forgot-password` | Request password reset       |
| POST   | `/api/auth/reset-password`  | Reset password               |
| GET    | `/api/dashboard`            | Retrieve protected dashboard |

### JWT Authentication

After a successful login, the backend returns a JWT.

The frontend stores the token in session storage and sends it when accessing protected endpoints.

Example:

```javascript
const response = await api.get("/api/dashboard", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

The backend validates the token before returning protected resources.

## Installation and Setup

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm
- Git
- Spring Boot backend
- MySQL database

### 1. Clone the Repository

```bash
git clone <your-frontend-repository-url>
```

### 2. Navigate into the Project

```bash
cd <your-project-folder>
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

### 5. Start the Backend

Ensure the Spring Boot backend and MySQL database are running on their configured ports.

The frontend communicates with the backend at `http://localhost:8080`.

## Running the Application

For the complete application to work:

1. Start the MySQL database.
2. Start the Spring Boot backend.
3. Start the React frontend using `npm run dev`.
4. Open the frontend in your browser.
5. Register an account and test the authentication flow.

## Security Considerations

- Passwords are handled and hashed by the backend using BCrypt.
- Authentication is handled using JWT.
- Protected requests include the JWT in the Authorization header.
- The backend validates JWT signatures and expiration.
- The frontend uses session storage, which is cleared when the browser tab session ends in normal browsing scenarios.

**Note:** Session storage is accessible to JavaScript. For production applications, consider stronger token-storage protections, such as secure, HttpOnly cookies, alongside appropriate CSRF protections.

## Future Improvements

- Integrate an email service for password-reset links.
- Implement and fully test the reset-password page.
- Add form validation and improved error handling.
- Add loading indicators and better user feedback.
- Improve responsive design and accessibility.
- Add automated frontend tests.
- Deploy the frontend and backend.


