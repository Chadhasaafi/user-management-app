# User Management System - DevOps Module

## 📋 Description
Application complète de gestion des utilisateurs développée avec:
- **Frontend**: Angular 17 (Standalone Components)
- **Backend**: Spring Boot 3.2.1
- **Database**: PostgreSQL 15

Cette application permet de:
- ✅ Enregistrer de nouveaux utilisateurs
- ✅ Afficher la liste des utilisateurs
- ✅ Supprimer des utilisateurs
- ✅ Validation des données (frontend & backend)

---

## 🛠️ Prérequis

Avant de commencer, assurez-vous d'avoir installé:

1. **Java 17** ou supérieur
   - Vérification: `java -version`
   - Download: https://www.oracle.com/java/technologies/downloads/

2. **Maven 3.6+**
   - Vérification: `mvn -version`
   - Download: https://maven.apache.org/download.cgi

3. **Node.js 18+** et **npm**
   - Vérification: `node -version` et `npm -version`
   - Download: https://nodejs.org/

4. **Angular CLI 17**
   ```bash
   npm install -g @angular/cli@17
   ```

5. **PostgreSQL 15** OU **Docker** (recommandé)
   - PostgreSQL: https://www.postgresql.org/download/
   - Docker Desktop: https://www.docker.com/products/docker-desktop/

---

## 🚀 Installation et Démarrage

### Option 1: Avec Docker (Recommandé - Plus Simple)

#### Étape 1: Démarrer PostgreSQL avec Docker

```bash
# Depuis le dossier racine du projet
cd user-management-app
docker-compose up -d
```

Vérification:
```bash
docker ps
# Vous devriez voir le container "user_management_postgres" en cours d'exécution
```

#### Étape 2: Démarrer le Backend (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Le backend sera accessible sur: **http://localhost:8080/api**

Vérification:
```bash
curl http://localhost:8080/api/users
# Devrait retourner une liste vide [] si aucun utilisateur n'existe
```

#### Étape 3: Démarrer le Frontend (Angular)

Ouvrez un **nouveau terminal**:

```bash
cd frontend
npm install
ng serve
```

Le frontend sera accessible sur: **http://localhost:4200**

---

### Option 2: Sans Docker (Installation Manuelle de PostgreSQL)

#### Étape 1: Installer et Configurer PostgreSQL

1. Installer PostgreSQL 15
2. Créer la base de données:

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Dans psql:
CREATE DATABASE user_management_db;
\q
```

3. Modifier le mot de passe si nécessaire dans `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=postgres
spring.datasource.password=VOTRE_MOT_DE_PASSE
```

#### Étape 2 & 3: Identiques à l'Option 1

---

## 📁 Structure du Projet

```
user-management-app/
│
├── backend/                          # Spring Boot Application
│   ├── src/main/java/
│   │   └── com/devops/usermanagement/
│   │       ├── model/               # Entités JPA
│   │       ├── repository/          # Repositories
│   │       ├── service/             # Business Logic
│   │       ├── controller/          # REST Controllers
│   │       ├── dto/                 # Data Transfer Objects
│   │       ├── exception/           # Exception Handling
│   │       └── config/              # Configuration
│   ├── src/main/resources/
│   │   └── application.properties   # Configuration DB
│   └── pom.xml                      # Maven Dependencies
│
├── frontend/                         # Angular Application
│   ├── src/app/
│   │   ├── components/              # UI Components
│   │   │   ├── user-registration/  # Registration Form
│   │   │   └── user-list/          # Users Table
│   │   ├── services/               # HTTP Services
│   │   ├── models/                 # TypeScript Interfaces
│   │   └── app.routes.ts           # Routing Config
│   ├── package.json                # npm Dependencies
│   └── angular.json                # Angular Config
│
├── database/
│   └── schema.sql                  # Database Schema
│
└── docker-compose.yml              # Docker Configuration
```

---

## 🔧 Endpoints API (Backend)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Créer un nouvel utilisateur |
| GET | `/api/users` | Récupérer tous les utilisateurs |
| GET | `/api/users/{id}` | Récupérer un utilisateur par ID |
| PUT | `/api/users/{id}` | Mettre à jour un utilisateur |
| DELETE | `/api/users/{id}` | Supprimer un utilisateur |

### Exemple de requête POST (Registration):

```json
{
  "firstName": "Ahmed",
  "lastName": "Ben Ali",
  "email": "ahmed@example.com",
  "password": "password123",
  "phoneNumber": "+216 12345678"
}
```

---

## 🧪 Test de l'Application

### 1. Test Backend (via curl ou Postman)

```bash
# Créer un utilisateur
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123",
    "phoneNumber": "12345678"
  }'

# Récupérer tous les utilisateurs
curl http://localhost:8080/api/users
```

### 2. Test Frontend

1. Ouvrir http://localhost:4200
2. Vous verrez le formulaire d'inscription
3. Remplir le formulaire et cliquer sur "Register"
4. Cliquer sur "View All Users" pour voir la liste

---

## 🐛 Résolution des Problèmes Courants

### Problème 1: Port 8080 déjà utilisé

**Solution**: Modifier le port dans `application.properties`:
```properties
server.port=8081
```

Et mettre à jour l'URL dans le frontend (`user.service.ts`):
```typescript
private apiUrl = 'http://localhost:8081/api/users';
```

### Problème 2: PostgreSQL ne démarre pas

**Avec Docker**:
```bash
docker-compose down
docker-compose up -d
docker logs user_management_postgres
```

**Sans Docker**:
```bash
# Vérifier le service PostgreSQL
sudo systemctl status postgresql
sudo systemctl start postgresql
```

### Problème 3: CORS Error

Vérifier que le backend est bien démarré et que la configuration CORS permet `http://localhost:4200`

### Problème 4: "Cannot find module" dans Angular

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Technologies et Versions

| Technologie | Version |
|-------------|---------|
| Java | 17 |
| Spring Boot | 3.2.1 |
| PostgreSQL | 15 |
| Angular | 17 |
| Node.js | 18+ |
| Maven | 3.6+ |

---

## 🎯 Fonctionnalités Implémentées

✅ **Backend**:
- REST API complète avec Spring Boot
- Validation des données avec Bean Validation
- Gestion des exceptions globale
- Configuration CORS
- JPA/Hibernate pour la persistance
- PostgreSQL comme base de données

✅ **Frontend**:
- Components Angular standalone (nouvelle architecture)
- Reactive Forms avec validation
- Services HTTP pour la communication API
- Routing
- Design responsive et moderne
- Gestion des erreurs

✅ **Database**:
- Schema PostgreSQL
- Configuration Docker
- Support manuel et automatisé

---

## 📝 Notes pour le Module DevOps

Cette application est structurée pour faciliter l'intégration DevOps:

- ✅ Structure claire et modulaire
- ✅ Configuration externalisée (application.properties)
- ✅ Support Docker pour la base de données
- ✅ Build scripts Maven et npm
- ✅ Prête pour CI/CD
- ✅ Logs et gestion d'erreurs
- ✅ Tests unitaires possibles

**Prochaines étapes possibles**:
- Version control (Git)
- CI/CD Pipeline (Jenkins, GitLab CI, GitHub Actions)
- Containerisation complète (Docker pour backend/frontend)
- Orchestration (Kubernetes)
- Monitoring et Logging
- Tests automatisés
- Déploiement cloud

---

## 👨‍💻 Utilisation

1. **Démarrer PostgreSQL**: `docker-compose up -d`
2. **Démarrer Backend**: `cd backend && mvn spring-boot:run`
3. **Démarrer Frontend**: `cd frontend && npm install && ng serve`
4. **Accéder à l'app**: http://localhost:4200

---

## 🎓 Pour le 24 Janvier

L'application est complète et fonctionnelle. Tous les fichiers sont prêts à être déployés sur votre PC localhost.

**Checklist finale**:
- [ ] PostgreSQL installé ou Docker installé
- [ ] Java 17 installé
- [ ] Maven installé
- [ ] Node.js et Angular CLI installés
- [ ] Base de données créée
- [ ] Backend démarre sans erreur
- [ ] Frontend démarre sans erreur
- [ ] Test d'inscription réussi
- [ ] Liste des utilisateurs affichée

---

Bon courage pour votre module DevOps! 🚀
