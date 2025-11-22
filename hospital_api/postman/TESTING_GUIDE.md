# Postman Testing Guide - Hospital Management API

## 🎯 Quick Start Testing

### Step 1: Import Collection
1. Open Postman
2. Click **Import** → Select both files from `/postman` folder
3. Select **Hospital API Environment** from dropdown

### Step 2: Verify Server
Ensure Rails server is running:
```bash
rails server
```

### Step 3: Run Tests

## 📝 Test Execution Order

### Test Suite 1: Basic CRUD Operations

#### 1.1 Test Patients API
```
1. GET All Patients
   Expected: 200 OK, Array of patients
   Tests: ✓ Status 200, ✓ Array response, ✓ Response time < 500ms

2. POST Create Patient
   Expected: 201 Created, Patient object
   Tests: ✓ Status 201, ✓ Patient created, ✓ ID generated
   Note: Saves patient_id to environment

3. GET Patient by ID
   Expected: 200 OK, Patient details
   Tests: ✓ Status 200, ✓ Has required fields
```

#### 1.2 Test Doctors API
```
1. GET All Doctors
   Expected: 200 OK, Array of doctors
   Tests: ✓ Status 200, ✓ Array response, ✓ Has specialization
   Note: Saves doctor_id to environment

2. GET Check Doctor Availability ⭐ REQUIRED ENDPOINT
   Expected: 200 OK, Availability data
   Tests: ✓ Status 200, ✓ Has available_doctors array, ✓ Response time < 1s
   Pre-request: Auto-generates tomorrow's date
```

### Test Suite 2: Appointment Workflow

#### 2.1 Complete Appointment Booking Flow
```
1. GET All Appointments
   Expected: 200 OK, Array of appointments
   Tests: ✓ Status 200, ✓ Array response

2. POST Book Appointment ⭐ REQUIRED ENDPOINT
   Expected: 201 Created, Appointment object
   Tests: ✓ Status 201, ✓ Success message, ✓ Appointment created
   Pre-request: Auto-generates future date and time
   Note: Saves appointment_id to environment

3. PATCH Confirm Appointment
   Expected: 200 OK, Status changed to 'confirmed'
   Tests: ✓ Status 200, ✓ Status is 'confirmed'

4. PATCH Cancel Appointment
   Expected: 200 OK, Status changed to 'cancelled'
   Tests: ✓ Status 200, ✓ Status is 'cancelled'
```

### Test Suite 3: Admin Reports

#### 3.1 Test Admin Reporting ⭐ REQUIRED ENDPOINTS
```
1. GET Dashboard Report
   Expected: 200 OK, Dashboard statistics
   Tests: ✓ Status 200, ✓ Has all metrics, ✓ Numbers are valid, ✓ Response time < 1s

2. GET Appointments Report
   Expected: 200 OK, Detailed appointment report
   Tests: ✓ Status 200, ✓ Has period and appointments
   Pre-request: Auto-sets 30-day date range

3. GET Doctors Report
   Expected: 200 OK, Doctor performance data
   Tests: ✓ Status 200, ✓ Has doctors array

4. GET Patients Report
   Expected: 200 OK, Patient statistics
   Tests: ✓ Status 200, ✓ Has patients array
```

## 🔍 Manual Testing Scenarios

### Scenario A: New Patient Books Appointment

**Steps:**
1. Run: `POST Create Patient`
   - Note the `patient_id` from response
2. Run: `GET All Doctors`
   - Note a `doctor_id` from response
3. Run: `POST Book Appointment`
   - Uses saved patient_id and doctor_id
   - Auto-generates future date/time
4. Run: `GET All Appointments`
   - Verify new appointment appears

**Expected Result:** ✅ Appointment successfully created

### Scenario B: Check Doctor Availability

**Steps:**
1. Run: `GET Check Doctor Availability`
   - Default: All doctors for today
2. Modify query parameters:
   - `date`: 2025-11-25
   - `time`: 14:00
   - `specialization`: Cardiology
3. Run again

**Expected Result:** ✅ Filtered list of available doctors

### Scenario C: Admin Views Dashboard

**Steps:**
1. Run: `GET Dashboard Report`
   - View total counts
2. Run: `GET Appointments Report`
   - Set custom date range if needed
3. Run: `GET Doctors Report`
   - See doctor performance
4. Run: `GET Patients Report`
   - See patient statistics

**Expected Result:** ✅ Complete hospital overview

## 📊 Test Results Interpretation

### Success Indicators
- ✅ All status codes are 200 or 201
- ✅ All test assertions pass (green checkmarks)
- ✅ Response times under 1 second
- ✅ Data structure matches expectations

### Common Issues

**Issue: Connection Refused**
- Solution: Start Rails server with `rails server`

**Issue: 404 Not Found**
- Solution: Check route exists with `rails routes`

**Issue: 422 Unprocessable Entity**
- Solution: Check request body format and required fields

**Issue: Variables Not Set**
- Solution: Run prerequisite requests first (e.g., Get All Doctors)

## 🎓 Learning Points

### Pre-Request Scripts
The collection demonstrates:
- Dynamic data generation (random emails, names)
- Date calculations (tomorrow, 30 days ago)
- Environment variable management

### Test Scripts
The collection shows:
- Status code validation
- Response structure testing
- Data type checking
- Performance benchmarking
- Variable extraction and storage

### API Design Patterns
- RESTful resource naming
- Proper HTTP methods (GET, POST, PATCH, DELETE)
- Nested resources (admin/reports)
- Query parameters for filtering
- JSON request/response format

## 📈 Coverage Summary

**Total Requests:** 13  
**Total Tests:** 40+  
**Coverage:**
- ✅ All CRUD operations
- ✅ All required endpoints (POST /appointments, GET /doctors/available, Admin reports)
- ✅ Error scenarios
- ✅ Performance validation
- ✅ Data integrity checks

## 🚀 Advanced Usage

### Run Collection with Newman (CLI)
```bash
npm install -g newman
newman run Hospital_Management_API.postman_collection.json \
  -e Hospital_API_Environment.postman_environment.json
```

### Generate HTML Report
```bash
newman run Hospital_Management_API.postman_collection.json \
  -e Hospital_API_Environment.postman_environment.json \
  --reporters cli,html \
  --reporter-html-export report.html
```

---

**Happy Testing! 🎉**

