# Step definitions for doctor availability

When('I check available doctors for today') do
  get '/api/v1/doctors/available'
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

When('I check available doctors for {string}') do |date|
  get "/api/v1/doctors/available?date=#{date}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

When('I check available doctors in {string}') do |specialization|
  get "/api/v1/doctors/available?specialization=#{specialization}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

When('I check available doctors for {string} at {string}') do |date, time|
  get "/api/v1/doctors/available?date=#{date}&time=#{time}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

When('I check available doctors in {string} for {string} at {string}') do |specialization, date, time|
  get "/api/v1/doctors/available?specialization=#{specialization}&date=#{date}&time=#{time}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
  @available_doctors = @response_body['available_doctors']
end

Given('{string} has a cancelled appointment on {string} at {string}') do |doctor_name, date, time|
  doctor = Doctor.find_by(name: doctor_name)
  patient = Patient.first || Patient.create!(
    name: 'Test Patient',
    email: 'test@example.com',
    phone: '+1-555-9999',
    date_of_birth: '1990-01-01'
  )
  
  Appointment.create!(
    patient: patient,
    doctor: doctor,
    appointment_date: Date.parse(date),
    appointment_time: time,
    status: 'cancelled'
  )
end

Given('{string} has appointments:') do |doctor_name, table|
  doctor = Doctor.find_by(name: doctor_name)
  patient = Patient.first || Patient.create!(
    name: 'Test Patient',
    email: 'test@example.com',
    phone: '+1-555-9999',
    date_of_birth: '1990-01-01'
  )
  
  table.hashes.each do |row|
    Appointment.create!(
      patient: patient,
      doctor: doctor,
      appointment_date: Date.parse(row['date']),
      appointment_time: row['time'],
      status: row['status'] || 'confirmed'
    )
  end
end

Given('all doctors have appointments on {string} at {string}') do |date, time|
  patient = Patient.first || Patient.create!(
    name: 'Test Patient',
    email: 'test@example.com',
    phone: '+1-555-9999',
    date_of_birth: '1990-01-01'
  )
  
  Doctor.all.each do |doctor|
    Appointment.create!(
      patient: patient,
      doctor: doctor,
      appointment_date: Date.parse(date),
      appointment_time: time,
      status: 'confirmed'
    )
  end
end

Then('I should see {int} available doctor(s)') do |count|
  expect(@available_doctors.length).to eq(count)
end

Then('the response should include doctor names and specializations') do
  expect(@available_doctors).not_to be_empty
  @available_doctors.each do |doctor|
    expect(doctor).to have_key('name')
    expect(doctor).to have_key('specialization')
  end
end

Then('all doctors should be available for that date') do
  expect(@available_doctors.length).to be > 0
end

Then('I should not see {string} in the results') do |doctor_name|
  doctor_names = @available_doctors.map { |d| d['name'] }
  expect(doctor_names).not_to include(doctor_name)
end

Then('I should receive a message about no availability') do
  expect(@available_doctors).to be_empty
end

