# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# Skip seeding in test environment (Cucumber will manage test data)
if Rails.env.test?
  puts "Skipping seeds in test environment..."
  return
end

puts "Seeding database..."

# Clear existing data
Appointment.destroy_all
Patient.destroy_all
Doctor.destroy_all
Admin.destroy_all

# Create Admins
puts "Creating admins..."
Admin.create!([
  { name: "Super Admin", email: "admin@hospital.com", role: "super_admin" },
  { name: "Hospital Manager", email: "manager@hospital.com", role: "manager" }
])

# Create Doctors
puts "Creating doctors..."
doctors = Doctor.create!([
  { name: "Dr. Sarah Johnson", email: "sarah.johnson@hospital.com", specialization: "Cardiology", phone: "+1-555-0101" },
  { name: "Dr. Michael Chen", email: "michael.chen@hospital.com", specialization: "Pediatrics", phone: "+1-555-0102" },
  { name: "Dr. Emily Rodriguez", email: "emily.rodriguez@hospital.com", specialization: "Orthopedics", phone: "+1-555-0103" },
  { name: "Dr. James Wilson", email: "james.wilson@hospital.com", specialization: "Neurology", phone: "+1-555-0104" },
  { name: "Dr. Lisa Anderson", email: "lisa.anderson@hospital.com", specialization: "Dermatology", phone: "+1-555-0105" }
])

# Create Patients
puts "Creating patients..."
patients = Patient.create!([
  { name: "John Doe", email: "john.doe@email.com", phone: "+1-555-1001", date_of_birth: "1985-03-15", medical_history: "No known allergies" },
  { name: "Jane Smith", email: "jane.smith@email.com", phone: "+1-555-1002", date_of_birth: "1990-07-22", medical_history: "Allergic to penicillin" },
  { name: "Robert Brown", email: "robert.brown@email.com", phone: "+1-555-1003", date_of_birth: "1978-11-30", medical_history: "Diabetic" },
  { name: "Maria Garcia", email: "maria.garcia@email.com", phone: "+1-555-1004", date_of_birth: "1995-05-18", medical_history: "Asthma" },
  { name: "David Lee", email: "david.lee@email.com", phone: "+1-555-1005", date_of_birth: "1982-09-25", medical_history: "Hypertension" }
])

# Create Appointments
puts "Creating appointments..."
Appointment.create!([
  { patient: patients[0], doctor: doctors[0], appointment_date: Date.today + 1, appointment_time: "09:00", status: "confirmed", notes: "Regular checkup" },
  { patient: patients[1], doctor: doctors[1], appointment_date: Date.today + 1, appointment_time: "10:00", status: "confirmed", notes: "Child vaccination" },
  { patient: patients[2], doctor: doctors[2], appointment_date: Date.today + 2, appointment_time: "14:00", status: "pending", notes: "Knee pain consultation" },
  { patient: patients[3], doctor: doctors[3], appointment_date: Date.today + 3, appointment_time: "11:00", status: "confirmed", notes: "Headache follow-up" },
  { patient: patients[4], doctor: doctors[4], appointment_date: Date.today + 4, appointment_time: "15:00", status: "pending", notes: "Skin rash examination" }
])

puts "Seeding completed!"
puts "Created:"
puts "  - #{Admin.count} admins"
puts "  - #{Doctor.count} doctors"
puts "  - #{Patient.count} patients"
puts "  - #{Appointment.count} appointments"
