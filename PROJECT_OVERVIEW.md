# Hospital Appointment Management System
## Class Project - Yazılım Gerçekleme ve Test

### Project Overview
This is a hospital appointment management system developed as a class project. The system allows:
- **Patients**: Book appointments online
- **Doctors**: View their availability status
- **Hospital Administrators**: Generate reports and manage the system

### Technology Stack
- **Backend**: Ruby on Rails 8+ (API-only mode)
- **Database**: PostgreSQL/SQLite
- **Testing**: 
  - RSpec for unit tests
  - Cucumber for BDD scenarios
  - Postman for API testing
  - Cypress for E2E testing
- **Frontend**: React (to be determined)

### Core Requirements (From Assignment Document)

#### 1. Main Features
- Patient online appointment booking
- Doctor availability viewing
- Hospital administrator reporting

#### 2. Key API Endpoints
- `POST /appointments` - Book an appointment
- `GET /doctors/available` - Check doctor availability
- Patient management endpoints
- Doctor management endpoints
- Admin reporting endpoints

#### 3. Development Approach
- AI-assisted development (vibe coding)
- Test-Driven Development (TDD)
- Behaviour-Driven Development (BDD)
- Modern Rails 8+ practices

### Project Phases

#### Phase 1: Setup and Foundation
- [x] Read and analyze requirements
- [ ] Initialize Rails 8+ API-only application
- [ ] Setup database and basic configuration
- [ ] Create initial project structure

#### Phase 2: Database and Models
- [ ] Design database schema
- [ ] Create Patient model
- [ ] Create Doctor model
- [ ] Create Appointment model
- [ ] Create Admin user model
- [ ] Setup associations and validations

#### Phase 3: API Development
- [ ] Patient registration and management endpoints
- [ ] Doctor profile and availability endpoints
- [ ] Appointment booking endpoints
- [ ] Admin reporting endpoints
- [ ] Authentication and authorization

#### Phase 4: Testing
- [ ] Write RSpec unit tests
- [ ] Create Cucumber BDD scenarios
- [ ] Setup Postman collection with scripts
- [ ] Implement Cypress E2E tests

#### Phase 5: Frontend
- [ ] Create patient interface
- [ ] Create doctor interface
- [ ] Create admin interface
- [ ] Integrate with backend API

#### Phase 6: Documentation
- [ ] Create comprehensive README
- [ ] Generate UML diagrams
- [ ] API documentation
- [ ] Setup instructions

### Database Schema (Planned)

#### Patients
- id, name, email, phone, date_of_birth, medical_history

#### Doctors
- id, name, email, specialization, phone, availability_schedule

#### Appointments
- id, patient_id, doctor_id, appointment_date, appointment_time, status, notes

#### Admins
- id, name, email, role

### Development Principles
1. **Stick to requirements**: Only implement what's explicitly asked
2. **Test-driven**: Write tests before implementation
3. **Clean code**: Follow Rails conventions
4. **Documentation**: Keep everything well-documented
5. **Simplicity**: Avoid over-engineering

### Current Status
- [x] Requirements analyzed
- [x] Task list created
- [ ] Project initialization - NEXT STEP

---
Last Updated: 2025-11-21

