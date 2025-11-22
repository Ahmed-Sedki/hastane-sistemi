# Cucumber BDD Tests - Hospital Management System

## 📋 Overview

This directory contains Behavior-Driven Development (BDD) scenarios written in Cucumber for the Hospital Management System. The scenarios cover the three main user stories required by the project:

1. **Patient Booking Appointments**
2. **Doctor Availability Checking**
3. **Admin Reporting**

## 📁 Structure

```
features/
├── patient_booking_appointment.feature  # Patient user stories (7 scenarios)
├── doctor_availability.feature          # Doctor availability scenarios (10 scenarios)
├── admin_reporting.feature              # Admin reporting scenarios (11 scenarios)
├── step_definitions/
│   ├── common_steps.rb                  # Shared step definitions
│   ├── patient_booking_steps.rb         # Patient-specific steps
│   ├── doctor_availability_steps.rb     # Availability checking steps
│   └── admin_reporting_steps.rb         # Admin reporting steps
└── support/
    └── env.rb                           # Cucumber environment configuration

Total: 3 feature files, 28 scenarios, 100+ steps
```

## 🎯 Feature Files

### 1. Patient Booking Appointment (7 scenarios)
**File:** `patient_booking_appointment.feature`

Scenarios:
- ✅ Patient successfully books an appointment
- ✅ Patient books appointment with specific specialization
- ✅ Patient cannot book appointment at already booked time
- ✅ Patient views their appointments
- ✅ Patient cancels an appointment
- ✅ Patient books appointment with notes
- ✅ Patient cannot book appointment in the past

**Key Features:**
- Appointment creation and validation
- Conflict detection (double booking prevention)
- Appointment cancellation
- Viewing appointment history
- Notes and special requirements

### 2. Doctor Availability (10 scenarios)
**File:** `doctor_availability.feature`

Scenarios:
- ✅ Check all available doctors for today
- ✅ Check available doctors for specific date
- ✅ Check available doctors by specialization
- ✅ Check available doctors for specific time slot
- ✅ Check available doctors with multiple filters
- ✅ All doctors busy at specific time
- ✅ Check availability for multiple time slots
- ✅ Cancelled appointments don't affect availability
- ✅ Only confirmed and pending appointments affect availability

**Key Features:**
- Date-based availability
- Time-based availability
- Specialization filtering
- Multiple filter combinations
- Status-based availability logic

### 3. Admin Reporting (11 scenarios)
**File:** `admin_reporting.feature`

Scenarios:
- ✅ Admin views dashboard report
- ✅ Admin views appointments report
- ✅ Admin filters appointments by date range
- ✅ Admin filters appointments by status
- ✅ Admin views doctors report
- ✅ Admin views patients report
- ✅ Admin views upcoming appointments
- ✅ Admin views appointments by specialization
- ✅ Admin identifies busiest doctors
- ✅ Admin views empty report
- ✅ Admin views report with no data in date range

**Key Features:**
- Dashboard statistics
- Appointment analytics
- Doctor performance metrics
- Patient statistics
- Date range filtering
- Status filtering

## 🚀 Running the Tests

### Run All Features
```bash
bundle exec cucumber
```

### Run Specific Feature
```bash
bundle exec cucumber features/patient_booking_appointment.feature
bundle exec cucumber features/doctor_availability.feature
bundle exec cucumber features/admin_reporting.feature
```

### Run Specific Scenario
```bash
bundle exec cucumber features/patient_booking_appointment.feature:18
```

### Run with Pretty Format
```bash
bundle exec cucumber --format pretty
```

### Run with HTML Report
```bash
bundle exec cucumber --format html --out=cucumber_report.html
```

## 📝 Writing New Scenarios

### Gherkin Syntax
```gherkin
Feature: Feature Name
  As a [role]
  I want to [action]
  So that [benefit]

  Background:
    Given [common setup]

  Scenario: Scenario Name
    Given [precondition]
    When [action]
    Then [expected result]
    And [additional assertion]
```

### Example
```gherkin
Scenario: Patient books an appointment
  Given I am a patient named "John Smith"
  And the following doctors exist:
    | name              | specialization |
    | Dr. Sarah Johnson | Cardiology     |
  When I book an appointment with "Dr. Sarah Johnson" for "2025-12-01" at "10:00"
  Then the appointment should be created successfully
  And the appointment status should be "pending"
```

## 🔧 Step Definitions

### Common Steps (`common_steps.rb`)
- Creating test data (doctors, patients, appointments)
- Database cleanup

### Patient Booking Steps (`patient_booking_steps.rb`)
- Booking appointments
- Viewing appointments
- Cancelling appointments
- Searching for doctors

### Doctor Availability Steps (`doctor_availability_steps.rb`)
- Checking availability by date
- Checking availability by time
- Filtering by specialization
- Multiple filter combinations

### Admin Reporting Steps (`admin_reporting_steps.rb`)
- Dashboard reports
- Appointments reports
- Doctors reports
- Patients reports
- Date range filtering

## ✅ Test Coverage

**Total Scenarios:** 28  
**Total Steps:** 100+

**Coverage by Feature:**
- Patient Booking: 7 scenarios
- Doctor Availability: 10 scenarios
- Admin Reporting: 11 scenarios

**API Endpoints Covered:**
- ✅ POST /api/v1/appointments
- ✅ GET /api/v1/appointments
- ✅ PATCH /api/v1/appointments/:id/cancel
- ✅ PATCH /api/v1/appointments/:id/confirm
- ✅ GET /api/v1/doctors/available
- ✅ GET /api/v1/admin/reports/dashboard
- ✅ GET /api/v1/admin/reports/appointments
- ✅ GET /api/v1/admin/reports/doctors
- ✅ GET /api/v1/admin/reports/patients

## 🎓 BDD Best Practices

1. **User-Focused Language:** Scenarios written from user perspective
2. **Clear Given-When-Then:** Each step has clear purpose
3. **Reusable Steps:** Common steps shared across features
4. **Data Tables:** Used for creating multiple records
5. **Background:** Common setup for all scenarios in a feature
6. **Descriptive Names:** Scenarios clearly describe what they test

## 📊 Benefits of BDD

- ✅ **Living Documentation:** Features serve as up-to-date documentation
- ✅ **Stakeholder Communication:** Non-technical stakeholders can read scenarios
- ✅ **Requirement Validation:** Ensures implementation matches requirements
- ✅ **Regression Testing:** Prevents breaking existing functionality
- ✅ **Test-First Development:** Write scenarios before implementation

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset test database
rails db:drop db:create db:migrate RAILS_ENV=test
```

### Pending Steps
If you see "undefined step" errors, implement the step definition in the appropriate file.

### Failed Scenarios
Check the error message and stack trace to identify the issue. Common causes:
- Missing test data
- Incorrect API endpoint
- Validation errors
- Database state issues

## 📚 Resources

- [Cucumber Documentation](https://cucumber.io/docs/cucumber/)
- [Cucumber Rails](https://github.com/cucumber/cucumber-rails)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

---

**Created for:** Hospital Management System Class Project  
**Date:** November 2025  
**Framework:** Cucumber + Rails 8.0.4

