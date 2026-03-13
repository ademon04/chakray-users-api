# Chakray Users API

REST API for user management — Technical Test  
**Author:** Gerardo Ballesteros  
**Stack:** Java 17 · Spring Boot 3.2 · Maven · JWT · AES256 · Swagger/OpenAPI · Docker

---

## Requirements

- Java 17+
- Maven 3.6.3+
- Docker (optional)

---

## Run locally

```bash
# Clone / unzip the project
cd chakray-users-api

# Build
mvn clean package -DskipTests

# Run
java -jar target/chakray-users-api-1.0.0.jar
```

API available at: `http://localhost:8080`

---

## Run with Docker

```bash
# Build image
docker build -t chakray-users-api .

# Run container
docker run -p 8080:8080 chakray-users-api
```

---

## Run tests

```bash
mvn test
```

---

## Swagger UI

Open in browser: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

---

## Authentication

All `/users` endpoints require a **Bearer JWT token**.

1. Call `POST /login` with `tax_id` and `password`
2. Copy the `token` from the response
3. Add header: `Authorization: Bearer <token>`

### Default users (in-memory)

| tax_id | password |
|---|---|
| AARR990101XXX | 7c4a8d09ca3762af61e59520943dc26494f8941b |
| BBBR880202YYY | password2 |
| CCCR770303ZZZ | password3 |

---

## API Endpoints

### Auth
| Method | Path | Description |
|---|---|---|
| POST | `/login` | Authenticate and get JWT token |

### Users
| Method | Path | Description |
|---|---|---|
| GET | `/users` | List all users (optional: `sortedBy`) |
| GET | `/users?sortedBy=name` | List sorted by name |
| GET | `/users?filter=name+co+user` | List filtered |
| GET | `/users/{id}` | Get user by ID |
| POST | `/users` | Create new user |
| PATCH | `/users/{id}` | Partial update user |
| DELETE | `/users/{id}` | Delete user |

### Filter operators
| Operator | Meaning |
|---|---|
| `co` | contains |
| `eq` | equals |
| `sw` | starts with |
| `ew` | ends with |

### Filter examples
```
GET /users?filter=name+co+user
GET /users?filter=email+ew+mail.com
GET /users?filter=phone+sw+55
GET /users?filter=tax_id+eq+AARR990101XXX
```

---

## Validations

- **RFC (tax_id):** Mexican RFC format — 12 chars (company) or 13 chars (person)
- **Phone (AndresFormat):** `+CC DD DDDD DDDD` — optional country code + 10 local digits
- **tax_id:** must be unique across all users
- **Password:** stored with AES-256, never returned in responses
- **created_at:** Madagascar timezone (EAT UTC+3), format `dd-MM-yyyy HH:mm`

---

## Project structure

```
src/main/java/com/ballesteros/chakrayusersapi/
├── controller/     UserController, AuthController
├── service/        UserService, AuthService
├── model/          User, Address
├── repository/     UserRepository (in-memory List)
├── security/       JwtUtil, JwtAuthFilter, AesEncryptionUtil, SecurityConfig
├── dto/            LoginRequest, LoginResponse
├── validation/     Rfc, RfcValidator, AndresPhone, AndresPhoneValidator
└── config/         SwaggerConfig
```
