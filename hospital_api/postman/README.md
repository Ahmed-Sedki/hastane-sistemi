# Hospital Management API - Postman Collection

This directory contains the Postman collection and environment for testing the Hospital Management System API.

## 📁 Files

- `Hospital_Management_API.postman_collection.json` - Complete API collection with all endpoints
- `Hospital_API_Environment.postman_environment.json` - Environment variables for the collection

## 🚀 Getting Started

### 1. Import into Postman

1. Open Postman
2. Click **Import** button
3. Select both JSON files from this directory
4. The collection and environment will be imported

### 2. Set Up Environment

1. In Postman, select **Hospital API Environment** from the environment dropdown (top right)
2. The base URL is already set to `http://localhost:3000`
3. Other variables will be populated automatically by pre-request and test scripts

### 3. Start the Rails Server

Before running the tests, make sure the Rails server is running:

```bash
cd hospital_api
rails server
```

The server will start on `http://localhost:3000`

## 📋 Collection Structure

The collection is organized into 4 main folders:

### 1. **Patients** (3 requests)
- Get All Patients
- Create Patient
- Get Patient by ID

### 2. **Doctors** (2 requests)
- Get All Doctors
- Check Doctor Availability ⭐ (Required endpoint)

### 3. **Appointments** (4 requests)
- Get All Appointments
- Book Appointment ⭐ (Required endpoint)
- Confirm Appointment
- Cancel Appointment

### 4. **Admin Reports** (4 requests)
- Dashboard Report ⭐ (Required endpoint)
- Appointments Report
- Doctors Report
- Patients Report

## 🔧 Features

### Pre-Request Scripts
The collection includes pre-request scripts that:
- Generate random patient data for testing
- Calculate future dates for appointments
- Set date ranges for reports
- Prepare test data dynamically

### Post-Response Tests
Each request includes automated tests that verify:
- HTTP status codes (200, 201, etc.)
- Response structure and data types
- Required fields in responses
- Response time performance
- Business logic validation

### Environment Variables
Variables are automatically managed:
- `patient_id` - Saved after creating a patient
- `doctor_id` - Saved from doctor list
- `appointment_id` - Saved after booking
- Dynamic dates and times for testing

## 🧪 Running Tests

### Run Individual Request
1. Select a request from the collection
2. Click **Send**
3. View the test results in the **Test Results** tab

### Run Entire Collection
1. Click the **...** menu on the collection
2. Select **Run collection**
3. Click **Run Hospital Management API**
4. View the test results summary

### Expected Results
All tests should pass with:
- ✅ Status codes: 200 (OK) or 201 (Created)
- ✅ Response structure validation
- ✅ Data type checks
- ✅ Performance benchmarks

## 📊 Test Coverage

The collection includes **40+ automated tests** covering:

- ✅ CRUD operations for all resources
- ✅ Appointment booking workflow
- ✅ Doctor availability checking
- ✅ Admin reporting functionality
- ✅ Error handling
- ✅ Response time validation
- ✅ Data integrity checks

## 🔍 Example Test Scenarios

### Scenario 1: Book an Appointment
1. Run "Get All Doctors" - saves `doctor_id`
2. Run "Book Appointment" - creates appointment with auto-generated date/time
3. Run "Confirm Appointment" - changes status to confirmed
4. Verify in "Get All Appointments"

### Scenario 2: Check Doctor Availability
1. Run "Check Doctor Availability"
2. Pre-request script sets tomorrow's date
3. Tests verify available doctors are returned
4. Can filter by specialization and time

### Scenario 3: Admin Dashboard
1. Run "Dashboard Report"
2. View total counts and statistics
3. Run "Appointments Report" with date range
4. Analyze appointment trends

## 💡 Tips

1. **Run in Order**: For best results, run requests in order within each folder
2. **Check Environment**: Ensure variables are populated after running requests
3. **Server Running**: Always verify the Rails server is running before testing
4. **Fresh Data**: Run `rails db:seed` to reset test data if needed

## 🐛 Troubleshooting

### Connection Refused
- Ensure Rails server is running on port 3000
- Check `base_url` in environment is correct

### Tests Failing
- Verify database has seed data: `rails db:seed`
- Check server logs for errors
- Ensure all migrations are run: `rails db:migrate`

### Variables Not Set
- Run "Get All Doctors" first to populate `doctor_id`
- Create a patient to populate `patient_id`
- Variables are set automatically by test scripts

## 📝 Notes

- All timestamps are in ISO 8601 format
- Dates use YYYY-MM-DD format
- Times use HH:MM format (24-hour)
- All responses are in JSON format
- Authentication is not implemented (as per requirements)

## ✅ Validation

This collection validates all required endpoints from the project specification:
- ✅ `POST /api/v1/appointments` - Appointment booking
- ✅ `GET /api/v1/doctors/available` - Doctor availability
- ✅ `GET /api/v1/admin/reports/*` - Admin reporting

---

**Created for**: Hospital Management System Class Project  
**Date**: November 2025  
**API Version**: v1

