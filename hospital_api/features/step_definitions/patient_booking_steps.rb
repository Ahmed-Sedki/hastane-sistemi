# Step definitions for patient booking appointments

Given('I am a patient named {string}') do |patient_name|
  @current_patient = Patient.find_by(name: patient_name)
  expect(@current_patient).not_to be_nil
end

When('I book an appointment with {string} for {string} at {string}') do |doctor_name, date, time|
  doctor = Doctor.find_by(name: doctor_name)

  post '/api/v1/appointments',
    params: {
      appointment: {
        patient_id: @current_patient.id,
        doctor_id: doctor.id,
        appointment_date: date,
        appointment_time: time,
        status: 'pending'
      }
    },
    as: :json

  @response_status = response.status
  @response_body = JSON.parse(response.body) rescue {}
  @last_appointment = Appointment.last if @response_status == 201
end

When('I book an appointment with {string} for {string} at {string} with notes {string}') do |doctor_name, date, time, notes|
  doctor = Doctor.find_by(name: doctor_name)

  post '/api/v1/appointments',
    params: {
      appointment: {
        patient_id: @current_patient.id,
        doctor_id: doctor.id,
        appointment_date: date,
        appointment_time: time,
        status: 'pending',
        notes: notes
      }
    }.to_json,
    headers: { 'Content-Type' => 'application/json' }

  @response_status = response.status
  @response_body = JSON.parse(response.body) rescue {}
  @last_appointment = Appointment.last if @response_status == 201
end

When('I try to book an appointment with {string} for {string} at {string}') do |doctor_name, date, time|
  doctor = Doctor.find_by(name: doctor_name)

  post '/api/v1/appointments',
    params: {
      appointment: {
        patient_id: @current_patient.id,
        doctor_id: doctor.id,
        appointment_date: date,
        appointment_time: time,
        status: 'pending'
      }
    }.to_json,
    headers: { 'Content-Type' => 'application/json' }

  @response_status = response.status
  @response_body = JSON.parse(response.body) rescue {}
end

When('I search for available doctors in {string}') do |specialization|
  get "/api/v1/doctors/available?specialization=#{specialization}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

When('I view my appointments') do
  get "/api/v1/appointments?patient_id=#{@current_patient.id}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @my_appointments = @response_body
end

When('I cancel the appointment') do
  patch "/api/v1/appointments/#{@last_appointment.id}/cancel"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @last_appointment.reload
end

Given('{string} has an appointment on {string} at {string}') do |doctor_name, date, time|
  doctor = Doctor.find_by(name: doctor_name)
  patient = Patient.first
  
  Appointment.create!(
    patient: patient,
    doctor: doctor,
    appointment_date: Date.parse(date),
    appointment_time: time,
    status: 'confirmed'
  )
end

Given('I have an appointment with {string} on {string} at {string}') do |doctor_name, date, time|
  doctor = Doctor.find_by(name: doctor_name)
  
  @last_appointment = Appointment.create!(
    patient: @current_patient,
    doctor: doctor,
    appointment_date: Date.parse(date),
    appointment_time: time,
    status: 'confirmed'
  )
end

Given('I have the following appointments:') do |table|
  table.hashes.each do |row|
    doctor = Doctor.find_by(name: row['doctor'])
    
    Appointment.create!(
      patient: @current_patient,
      doctor: doctor,
      appointment_date: Date.parse(row['date']),
      appointment_time: row['time'],
      status: row['status']
    )
  end
end

Then('the appointment should be created successfully') do
  expect(@response_status).to eq(201)
  expect(@response_body).to have_key('message')
  expect(@response_body['message']).to include('successfully')
end

Then('the appointment should not be created') do
  expect(@response_status).to eq(422)
end

Then('the appointment status should be {string}') do |status|
  expect(@last_appointment.status).to eq(status)
end

Then('I should receive a confirmation message') do
  expect(@response_body).to have_key('message')
  expect(@response_body['message']).to include('successfully')
end

Then('I should receive a cancellation confirmation') do
  expect(@response_status).to eq(200)
  expect(@response_body['appointment']['status']).to eq('cancelled')
end

Then('I should see {string} in the results') do |doctor_name|
  doctor_names = @available_doctors.map { |d| d['name'] }
  expect(doctor_names).to include(doctor_name)
end

Then('I should see {int} appointments') do |count|
  expect(@my_appointments.length).to eq(count)
end

Then('I should see an appointment with {string} on {string}') do |doctor_name, date|
  appointment = @my_appointments.find do |apt|
    apt['doctor']['name'] == doctor_name && apt['appointment_date'] == date
  end
  expect(appointment).not_to be_nil
end

Then('the appointment should have notes {string}') do |notes|
  expect(@last_appointment.notes).to eq(notes)
end

Then('I should see an error message {string}') do |error_message|
  expect(@response_body).to have_key('errors')
  expect(@response_body['errors'].join(' ')).to include(error_message)
end

Then('I should see an error message about past dates') do
  expect(@response_body).to have_key('errors')
  expect(@response_body['errors']).not_to be_empty
end

