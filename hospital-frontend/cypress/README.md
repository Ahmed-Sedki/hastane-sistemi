# Cypress E2E Testing Guide

## 📋 Overview

This directory contains comprehensive End-to-End (E2E) tests for the Hospital Management System using Cypress.

## 🗂️ Test Structure

```
cypress/
├── e2e/
│   ├── patient-portal.cy.ts       # Patient portal tests (150+ lines)
│   ├── doctor-portal.cy.ts        # Doctor portal tests (150+ lines)
│   ├── admin-portal.cy.ts         # Admin portal tests (150+ lines)
│   └── navigation.cy.ts           # Navigation & integration tests (150+ lines)
├── fixtures/
│   ├── patients.json              # Patient test data
│   ├── doctors.json               # Doctor test data
│   └── appointments.json          # Appointment test data
├── support/
│   ├── commands.ts                # Custom Cypress commands
│   └── e2e.ts                     # Support file configuration
└── README.md                      # This file
```

## 🧪 Test Coverage

### **Patient Portal Tests** (`patient-portal.cy.ts`)
- ✅ Patient selection from dropdown
- ✅ Appointment booking form validation
- ✅ Successful appointment booking
- ✅ View appointments list
- ✅ Cancel appointments
- ✅ Status badge display
- ✅ Responsive design (mobile & tablet)

### **Doctor Portal Tests** (`doctor-portal.cy.ts`)
- ✅ Doctor selection from dropdown
- ✅ Doctor information display
- ✅ Statistics cards (total, pending, confirmed)
- ✅ Date filter for appointments
- ✅ View appointments with patient details
- ✅ Confirm pending appointments
- ✅ Status badge styling
- ✅ Responsive design (mobile & tablet)

### **Admin Portal Tests** (`admin-portal.cy.ts`)
- ✅ Tab navigation (Dashboard, Appointments, Doctors, Patients)
- ✅ System overview statistics
- ✅ Appointments report with filters
- ✅ Date range filtering
- ✅ Status filtering
- ✅ Doctors report table
- ✅ Patients report table
- ✅ Data table hover effects
- ✅ Responsive design (mobile & tablet)

### **Navigation Tests** (`navigation.cy.ts`)
- ✅ Initial application load
- ✅ Header and footer display
- ✅ Portal navigation
- ✅ Active tab highlighting
- ✅ UI consistency across portals
- ✅ Responsive navigation
- ✅ Performance testing
- ✅ Accessibility testing

## 🚀 Running Tests

### **Prerequisites**
1. Backend server must be running on `http://localhost:3000`
2. Frontend dev server must be running on `http://localhost:5173`

### **Start Servers**
```bash
# Terminal 1 - Start Rails backend
cd hospital_api
rails server

# Terminal 2 - Start React frontend
cd hospital-frontend
npm run dev
```

### **Run Tests**

#### **Interactive Mode (Cypress UI)**
```bash
npm run cypress:open
```
- Opens Cypress Test Runner
- Select E2E Testing
- Choose a browser (Chrome, Firefox, Edge)
- Click on test files to run them

#### **Headless Mode (CI/CD)**
```bash
npm run test:e2e
```
- Runs all tests in headless mode
- Generates screenshots on failure
- Suitable for CI/CD pipelines

#### **Headed Mode (Watch Tests Run)**
```bash
npm run test:e2e:headed
```
- Runs tests with browser visible
- Good for debugging

#### **Specific Browser**
```bash
npm run test:e2e:chrome    # Run in Chrome
npm run test:e2e:firefox   # Run in Firefox
```

#### **Run Specific Test File**
```bash
npx cypress run --spec "cypress/e2e/patient-portal.cy.ts"
```

## 🛠️ Custom Commands

We've created custom Cypress commands for common operations:

### **`cy.selectPatient(patientName)`**
Selects a patient from the dropdown
```typescript
cy.selectPatient('John Doe')
```

### **`cy.selectDoctor(doctorName)`**
Selects a doctor from the dropdown
```typescript
cy.selectDoctor('Dr. Smith')
```

### **`cy.navigateToDashboard(dashboard)`**
Navigates to a specific dashboard
```typescript
cy.navigateToDashboard('patient')  // or 'doctor' or 'admin'
```

### **`cy.bookAppointment(data)`**
Books an appointment with provided data
```typescript
cy.bookAppointment({
  patient: 'John Doe',
  doctor: 'Dr. Smith',
  date: '2024-01-15',
  time: '10:00',
  notes: 'Regular checkup'
})
```

## 📊 Test Results

After running tests, you'll find:
- **Screenshots**: `cypress/screenshots/` (on test failure)
- **Videos**: Disabled by default (can be enabled in `cypress.config.ts`)

## 🔧 Configuration

Configuration is in `cypress.config.ts`:
- **Base URL**: `http://localhost:5173`
- **API URL**: `http://localhost:3000/api/v1`
- **Viewport**: 1280x720
- **Timeouts**: 10 seconds

## 📝 Writing New Tests

1. Create a new file in `cypress/e2e/` with `.cy.ts` extension
2. Use the existing test structure as a template
3. Utilize custom commands for common operations
4. Add fixtures in `cypress/fixtures/` if needed
5. Run tests to verify they pass

## 🐛 Debugging Tips

1. **Use `.only()` to run a single test**:
   ```typescript
   it.only('should do something', () => { ... })
   ```

2. **Use `cy.pause()` to pause execution**:
   ```typescript
   cy.pause()
   ```

3. **Use `cy.debug()` to debug**:
   ```typescript
   cy.debug()
   ```

4. **Check browser console** in Cypress Test Runner

## ✅ Best Practices

- ✅ Use data attributes for selectors when possible
- ✅ Keep tests independent and isolated
- ✅ Use custom commands for repeated actions
- ✅ Use fixtures for test data
- ✅ Clean up after tests (database, state)
- ✅ Test both happy paths and error cases
- ✅ Test responsive design
- ✅ Test accessibility

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Testing Library Cypress](https://testing-library.com/docs/cypress-testing-library/intro/)

