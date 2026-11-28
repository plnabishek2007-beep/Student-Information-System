# Student Information System

A full-stack campus administration platform for Data Alcott Systems internship task **DAS-JV-ED-003**.

- Repository: https://github.com/plnabishek2007-beep/Student-Information-System
- Task reference: https://www.freeinternships.in/java-full-stack-internship/remote-java-full-stack-internship-student-information-system-jv-ed-003.php

## Features

- Role-based Admin, Teacher, Student, and Parent accounts
- 30 seeded fictional students
- Student search, create, update, delete, and detail API
- Attendance and grade REST APIs
- Live dashboard statistics and charts
- CSV export, responsive layout, and dark mode
- H2 persistent local database with optional MySQL profile

## Stack

React 19, TypeScript, Vite, Recharts, Axios, Lucide; Java 17, Spring Boot 4, Spring Security, Spring Data JPA, Maven, H2/MySQL.

```mermaid
flowchart LR
  UI[React Dashboard] --> API[Spring REST API]
  API --> SECURITY[Spring Security]
  API --> JPA[JPA Repositories]
  JPA --> DB[(H2 or MySQL)]
```

## Run locally

Frontend: http://localhost:5173  
Backend: http://localhost:8080  
H2 console: http://localhost:8080/h2-console

Open the frontend URL for the website. Visiting `http://localhost:8080/` now redirects to the frontend; do not use the backend port as a browser UI.

```bat
start-all.bat
```

Manual backend:

```bat
cd backend
mvnw.cmd spring-boot:run
```

Manual frontend:

```bat
cd frontend
npm.cmd install
npm.cmd run dev
```

## Demo accounts

| Role | Username | Password |
|---|---|---|
| Admin | admin@sis.edu | admin123 |
| Teacher | teacher@sis.edu | teacher123 |
| Student | student@sis.edu | student123 |
| Parent | parent@sis.edu | parent123 |

## MySQL

Run [database/setup.sql](database/setup.sql), then:

```bat
set MYSQL_USERNAME=sis
set MYSQL_PASSWORD=sis_password
cd backend
mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=mysql
```

## Verification

```bat
cd backend
mvnw.cmd test
cd ..\frontend
npm.cmd run build
```

## API overview

- `GET /api/auth/me`
- `GET/POST/PUT/DELETE /api/students`
- `GET/POST /api/attendance`
- `POST /api/attendance/bulk`
- `GET/POST /api/grades`
- `GET /api/dashboard/stats`
