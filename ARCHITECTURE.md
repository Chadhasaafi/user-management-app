# Architecture - User Management System

## 📐 Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                         ARCHITECTURE                             │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐         HTTP/REST          ┌──────────────┐
│              │◄──────────────────────────►│              │
│   Frontend   │      JSON (Port 4200)      │   Backend    │
│   Angular    │                            │ Spring Boot  │
│              │                            │  (Port 8080) │
└──────────────┘                            └──────┬───────┘
                                                   │
                                                   │ JDBC
                                                   │
                                            ┌──────▼───────┐
                                            │              │
                                            │  PostgreSQL  │
                                            │ (Port 5432)  │
                                            │              │
                                            └──────────────┘
```

---

## 🎯 Architecture en Couches

### Frontend (Angular)

```
┌─────────────────────────────────────────────────┐
│                  FRONTEND LAYERS                 │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌────────────────────────────────────────┐     │
│  │  Components (Presentation Layer)       │     │
│  │  - UserRegistrationComponent          │     │
│  │  - UserListComponent                  │     │
│  └──────────────┬─────────────────────────┘     │
│                 │                                │
│  ┌──────────────▼─────────────────────────┐     │
│  │  Services (Business Logic Layer)       │     │
│  │  - UserService (HTTP Client)           │     │
│  └──────────────┬─────────────────────────┘     │
│                 │                                │
│  ┌──────────────▼─────────────────────────┐     │
│  │  Models (Data Layer)                   │     │
│  │  - User Interface                      │     │
│  │  - UserRegistration Interface          │     │
│  └────────────────────────────────────────┘     │
│                                                  │
└─────────────────────────────────────────────────┘
```

### Backend (Spring Boot)

```
┌─────────────────────────────────────────────────┐
│                 BACKEND LAYERS                   │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌────────────────────────────────────────┐     │
│  │  Controller Layer (REST API)           │     │
│  │  - UserController                      │     │
│  │  - @RestController, @RequestMapping    │     │
│  └──────────────┬─────────────────────────┘     │
│                 │                                │
│  ┌──────────────▼─────────────────────────┐     │
│  │  Service Layer (Business Logic)        │     │
│  │  - UserService                         │     │
│  │  - @Service, @Transactional            │     │
│  └──────────────┬─────────────────────────┘     │
│                 │                                │
│  ┌──────────────▼─────────────────────────┐     │
│  │  Repository Layer (Data Access)        │     │
│  │  - UserRepository extends JpaRepository│     │
│  │  - @Repository                         │     │
│  └──────────────┬─────────────────────────┘     │
│                 │                                │
│  ┌──────────────▼─────────────────────────┐     │
│  │  Model Layer (Entities)                │     │
│  │  - User (@Entity, @Table)              │     │
│  │  - UserDTO, UserRegistrationDTO        │     │
│  └────────────────────────────────────────┘     │
│                                                  │
│  ┌────────────────────────────────────────┐     │
│  │  Cross-Cutting Concerns                │     │
│  │  - GlobalExceptionHandler              │     │
│  │  - CorsConfig                          │     │
│  └────────────────────────────────────────┘     │
│                                                  │
└─────────────────────────────────────────────────┘
```

---

## 🔄 Flux de Données

### 1. Enregistrement d'un Utilisateur (POST /register)

```
User fills form          HTTP POST Request        Validate DTO
     │                          │                      │
     │                          │                      │
┌────▼────┐              ┌──────▼──────┐       ┌──────▼──────┐
│ Angular │              │   Spring    │       │   Service   │
│Component│─────────────►│ Controller  │──────►│    Layer    │
└─────────┘   JSON       └─────────────┘       └──────┬──────┘
                                                       │
                                                       │ Check if
                                                       │ email exists
                                                       │
                                                ┌──────▼──────┐
                                                │ Repository  │
                                                │    Layer    │
                                                └──────┬──────┘
                                                       │
                                                       │ SQL INSERT
                                                       │
                                                ┌──────▼──────┐
                                                │ PostgreSQL  │
                                                │  Database   │
                                                └─────────────┘
```

### 2. Récupération de la Liste (GET /users)

```
User clicks            HTTP GET Request         Query all users
"View Users"                  │                      │
     │                        │                      │
┌────▼────┐            ┌──────▼──────┐       ┌──────▼──────┐
│ Angular │            │   Spring    │       │ Repository  │
│Component│◄───────────│ Controller  │◄──────│    Layer    │
└─────────┘   JSON     └─────────────┘       └──────▲──────┘
   │ Array                                           │
   │                                                 │ SQL SELECT
   │                                          ┌──────┴──────┐
   │                                          │ PostgreSQL  │
   └─────► Display in table                  │  Database   │
                                              └─────────────┘
```

---

## 🗄️ Modèle de Données

### Table: users

```sql
┌─────────────┬──────────────┬──────────────┬─────────┐
│   Column    │     Type     │  Constraint  │  Index  │
├─────────────┼──────────────┼──────────────┼─────────┤
│ id          │ BIGSERIAL    │ PRIMARY KEY  │ PK      │
│ first_name  │ VARCHAR(50)  │ NOT NULL     │         │
│ last_name   │ VARCHAR(50)  │ NOT NULL     │         │
│ email       │ VARCHAR(100) │ UNIQUE, NN   │ INDEX   │
│ password    │ VARCHAR(255) │ NOT NULL     │         │
│ phone_number│ VARCHAR(15)  │              │         │
│ active      │ BOOLEAN      │ DEFAULT TRUE │         │
│ created_at  │ TIMESTAMP    │ NOT NULL     │         │
│ updated_at  │ TIMESTAMP    │ NOT NULL     │         │
└─────────────┴──────────────┴──────────────┴─────────┘
```

---

## 🛡️ Sécurité et Validation

### Frontend Validation (Angular)
- Required fields: firstName, lastName, email, password
- Email format validation
- Minimum length validation
- Real-time form validation feedback

### Backend Validation (Spring Boot)
- Bean Validation (@NotBlank, @Email, @Size)
- Global exception handling
- Unique email constraint
- SQL injection prevention (JPA)

### CORS Configuration
- Allowed origin: http://localhost:4200
- Allowed methods: GET, POST, PUT, DELETE, OPTIONS
- Credentials support enabled

---

## 📊 API Endpoints

```
┌────────┬─────────────────────────┬────────────────────────┐
│ Method │       Endpoint          │      Description       │
├────────┼─────────────────────────┼────────────────────────┤
│ POST   │ /api/users/register     │ Create new user        │
│ GET    │ /api/users              │ Get all users          │
│ GET    │ /api/users/{id}         │ Get user by ID         │
│ PUT    │ /api/users/{id}         │ Update user            │
│ DELETE │ /api/users/{id}         │ Delete user            │
└────────┴─────────────────────────┴────────────────────────┘
```

---

## 🔌 Technologies Stack

### Frontend
```
┌─────────────────────────────────────┐
│ Angular 17 (Standalone Components)  │
│ TypeScript 5.2                      │
│ RxJS 7.8                           │
│ Angular Router                      │
│ Angular Forms (Template-driven)     │
│ HttpClient                         │
└─────────────────────────────────────┘
```

### Backend
```
┌─────────────────────────────────────┐
│ Spring Boot 3.2.1                   │
│ Spring Web (REST)                   │
│ Spring Data JPA                     │
│ Spring Validation                   │
│ Lombok                             │
│ PostgreSQL Driver                   │
└─────────────────────────────────────┘
```

### Database
```
┌─────────────────────────────────────┐
│ PostgreSQL 15                       │
│ JPA/Hibernate (ORM)                 │
│ Docker (optional deployment)        │
└─────────────────────────────────────┘
```

---

## 🚀 Déploiement

### Environnement de Développement (Local)

```
┌────────────────────────────────────────────────┐
│              Development Setup                  │
├────────────────────────────────────────────────┤
│                                                 │
│  Frontend: ng serve → localhost:4200           │
│  Backend:  mvn spring-boot:run → localhost:8080│
│  Database: docker-compose up → localhost:5432  │
│                                                 │
└────────────────────────────────────────────────┘
```

### Production-Ready Features

- ✅ Externalized configuration (application.properties)
- ✅ Docker support for database
- ✅ Structured logging
- ✅ Exception handling
- ✅ Input validation
- ✅ CORS configuration
- ✅ RESTful API design
- ✅ Clean architecture

### Prochaines Étapes DevOps

1. **Version Control**: Git initialization, .gitignore configured
2. **CI/CD Pipeline**: Jenkins, GitLab CI, or GitHub Actions
3. **Containerization**: Dockerfile for backend and frontend
4. **Orchestration**: Kubernetes deployment
5. **Monitoring**: Prometheus + Grafana
6. **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
7. **Security**: Spring Security, JWT authentication
8. **Testing**: Unit tests, Integration tests
9. **Cloud Deployment**: AWS, Azure, or GCP

---

## 📈 Scalability Considerations

### Horizontal Scaling
- Stateless backend (Spring Boot)
- Load balancer ready
- Database connection pooling

### Vertical Scaling
- JVM tuning options
- Database query optimization
- Caching strategies (Redis)

### Microservices Evolution
```
Current Monolith → Future Microservices

┌─────────────────┐         ┌──────────────┐
│  User Service   │         │ Auth Service │
└─────────────────┘         └──────────────┘
        │                           │
        └───────────┬───────────────┘
                    │
            ┌───────▼────────┐
            │  API Gateway   │
            └────────────────┘
```

---

Cette architecture est conçue pour être:
- ✅ **Maintenable**: Code propre et bien structuré
- ✅ **Scalable**: Prête pour la croissance
- ✅ **Testable**: Couches bien séparées
- ✅ **Déployable**: Support Docker et CI/CD
- ✅ **Sécurisée**: Validation et gestion des erreurs

Parfait pour démarrer votre module DevOps! 🎓
