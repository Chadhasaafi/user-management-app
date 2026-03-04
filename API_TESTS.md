# User Management API - Test Collection

## 1. Register New User
POST http://localhost:8080/api/users/register
Content-Type: application/json

{
  "firstName": "Ahmed",
  "lastName": "Ben Salem",
  "email": "ahmed.salem@example.com",
  "password": "securePass123",
  "phoneNumber": "+216 12345678"
}

---

## 2. Get All Users
GET http://localhost:8080/api/users

---

## 3. Get User By ID
GET http://localhost:8080/api/users/1

---

## 4. Update User
PUT http://localhost:8080/api/users/1
Content-Type: application/json

{
  "firstName": "Ahmed",
  "lastName": "Ben Salem Updated",
  "email": "ahmed.salem@example.com",
  "phoneNumber": "+216 98765432"
}

---

## 5. Delete User
DELETE http://localhost:8080/api/users/1

---

## Sample Test Data

### User 1 - Valid
{
  "firstName": "Fatima",
  "lastName": "Trabelsi",
  "email": "fatima.trabelsi@example.com",
  "password": "password123",
  "phoneNumber": "+216 20123456"
}

### User 2 - Valid
{
  "firstName": "Mohamed",
  "lastName": "Gharbi",
  "email": "mohamed.gharbi@example.com",
  "password": "myPass456",
  "phoneNumber": "+216 50987654"
}

### User 3 - Invalid (missing required fields)
{
  "firstName": "Test",
  "email": "test@example.com"
}
# Should return validation error

### User 4 - Invalid (duplicate email)
{
  "firstName": "Duplicate",
  "lastName": "User",
  "email": "ahmed.salem@example.com",
  "password": "password"
}
# Should return conflict error if ahmed.salem@example.com already exists
