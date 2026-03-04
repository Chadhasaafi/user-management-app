# Guide de Dépannage - User Management System

## 🔧 Problèmes Courants et Solutions

### 1. PostgreSQL - Problèmes de Connexion

#### Problème: "Connection refused" ou "could not connect to server"

**Avec Docker:**
```bash
# Vérifier si le container tourne
docker ps

# Si le container n'existe pas, le démarrer
docker-compose up -d

# Voir les logs
docker logs user_management_postgres

# Redémarrer le container
docker-compose restart
```

**Sans Docker:**
```bash
# Windows
services.msc
# Chercher "PostgreSQL" et démarrer le service

# Linux
sudo systemctl status postgresql
sudo systemctl start postgresql

# Mac
brew services start postgresql
```

#### Problème: "password authentication failed"

Modifier `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=postgres
spring.datasource.password=VOTRE_MOT_DE_PASSE_CORRECT
```

---

### 2. Backend (Spring Boot) - Erreurs de Démarrage

#### Problème: "Port 8080 already in use"

**Solution 1: Changer le port**
Dans `application.properties`:
```properties
server.port=8081
```

N'oubliez pas de mettre à jour le frontend (`frontend/src/app/services/user.service.ts`):
```typescript
private apiUrl = 'http://localhost:8081/api/users';
```

**Solution 2: Tuer le processus**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

#### Problème: "Could not find or load main class"

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### Problème: Maven build fails

```bash
# Vérifier Java version
java -version
# Doit être 17 ou supérieur

# Nettoyer et rebuild
mvn clean
mvn install -U
```

---

### 3. Frontend (Angular) - Problèmes de Build/Serve

#### Problème: "Cannot find module" ou "Module not found"

```bash
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

#### Problème: "Port 4200 already in use"

**Solution 1: Utiliser un autre port**
```bash
ng serve --port 4201
```

**Solution 2: Tuer le processus**
```bash
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :4200
kill -9 <PID>
```

#### Problème: "Angular CLI not found"

```bash
npm install -g @angular/cli@17
```

---

### 4. CORS Errors

#### Problème: "Access to XMLHttpRequest has been blocked by CORS policy"

**Vérifications:**
1. Backend est bien démarré sur port 8080
2. Frontend tourne sur port 4200
3. La configuration CORS dans `CorsConfig.java` permet `http://localhost:4200`

**Solution:**
Vérifier que `CorsConfig.java` contient:
```java
config.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
```

Redémarrer le backend après modification.

---

### 5. Base de Données - Problèmes de Schema

#### Problème: "Table 'users' doesn't exist"

**Avec Hibernate (automatic):**
Dans `application.properties`, vérifier:
```properties
spring.jpa.hibernate.ddl-auto=update
```

**Manuel:**
```bash
# Se connecter à PostgreSQL
docker exec -it user_management_postgres psql -U postgres -d user_management_db

# Ou sans Docker
psql -U postgres -d user_management_db

# Créer la table manuellement
CREATE TABLE users (...);
```

#### Problème: "Database does not exist"

```bash
# Avec Docker
docker exec -it user_management_postgres psql -U postgres
CREATE DATABASE user_management_db;

# Sans Docker
psql -U postgres
CREATE DATABASE user_management_db;
```

---

### 6. Tests API - Validation Errors

#### Problème: "Validation failed" lors de l'inscription

**Vérifier:**
- firstName: min 2 caractères, obligatoire
- lastName: min 2 caractères, obligatoire
- email: format email valide, obligatoire
- password: min 6 caractères, obligatoire

**Exemple de requête valide:**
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

### 7. Docker - Problèmes Généraux

#### Problème: Docker daemon not running

```bash
# Windows: Démarrer Docker Desktop
# Linux:
sudo systemctl start docker

# Vérifier
docker ps
```

#### Problème: "port is already allocated"

```bash
# Voir quel processus utilise le port 5432
docker ps

# Arrêter les containers
docker-compose down

# Redémarrer
docker-compose up -d
```

---

### 8. Performance - Application Lente

#### Backend trop lent

**Vérifier:**
1. Connexion PostgreSQL OK
2. Logs pour erreurs: `mvn spring-boot:run`
3. Augmenter la mémoire JVM si nécessaire:
```bash
export MAVEN_OPTS="-Xmx1024m"
mvn spring-boot:run
```

#### Frontend trop lent

```bash
# Build en mode développement (plus rapide)
ng serve --configuration development

# Nettoyer le cache
rm -rf .angular/cache
```

---

### 9. Commandes Utiles de Diagnostic

```bash
# Vérifier tous les ports utilisés
netstat -ano | findstr "8080 4200 5432"  # Windows
lsof -i :8080 -i :4200 -i :5432          # Linux/Mac

# Tester la connexion PostgreSQL
docker exec -it user_management_postgres psql -U postgres -c "SELECT version();"

# Tester le backend
curl http://localhost:8080/api/users

# Voir les logs Docker
docker logs -f user_management_postgres

# Voir les processus Java
jps -l
```

---

### 10. Reset Complet

Si tout échoue, reset complet:

```bash
# 1. Arrêter tout
docker-compose down
# Tuer manuellement les processus backend et frontend

# 2. Nettoyer
cd backend
mvn clean
cd ../frontend
rm -rf node_modules .angular

# 3. Redémarrer PostgreSQL
docker-compose up -d

# 4. Rebuild Backend
cd backend
mvn clean install

# 5. Reinstall Frontend
cd ../frontend
npm install

# 6. Démarrer tout
# Terminal 1: cd backend && mvn spring-boot:run
# Terminal 2: cd frontend && ng serve
```

---

## 📞 Checklist de Vérification

Avant de demander de l'aide, vérifier:

- [ ] Java 17+ installé: `java -version`
- [ ] Maven installé: `mvn -version`
- [ ] Node.js installé: `node -version`
- [ ] Angular CLI installé: `ng version`
- [ ] Docker running (si utilisé): `docker ps`
- [ ] PostgreSQL accessible: `psql -U postgres` ou vérifier Docker
- [ ] Ports libres: 8080, 4200, 5432
- [ ] Backend démarre sans erreur
- [ ] Frontend démarre sans erreur
- [ ] Pas d'erreurs CORS dans la console navigateur

---

Bon courage! 🚀
