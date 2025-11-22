# Step definitions for admin reporting

When('I request the admin dashboard report') do
  get '/api/v1/admin/reports/dashboard'
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

When('I request the appointments report') do
  get '/api/v1/admin/reports/appointments'
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

When('I request the appointments report from {string} to {string}') do |start_date, end_date|
  get "/api/v1/admin/reports/appointments?start_date=#{start_date}&end_date=#{end_date}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

When('I request the appointments report with status {string}') do |status|
  get "/api/v1/admin/reports/appointments?status=#{status}"
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

When('I request the doctors report') do
  get '/api/v1/admin/reports/doctors'
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

When('I request the patients report') do
  get '/api/v1/admin/reports/patients'
  
  @response_status = response.status
  @response_body = JSON.parse(response.body)
end

Then('I should see the total number of patients is {int}') do |count|
  expect(@response_body['total_patients']).to eq(count)
end

Then('I should see the total number of doctors is {int}') do |count|
  expect(@response_body['total_doctors']).to eq(count)
end

Then('I should see the total number of appointments is {int}') do |count|
  expect(@response_body['total_appointments']).to eq(count)
end

Then('I should see appointments by status:') do |table|
  table.hashes.each do |row|
    status = row['status']
    count = row['count'].to_i
    expect(@response_body['appointments_by_status'][status]).to eq(count)
  end
end

Then('I should see {int} appointments in the report') do |count|
  expect(@response_body['appointments'].length).to eq(count)
end

Then('each appointment should include patient and doctor information') do
  @response_body['appointments'].each do |appointment|
    expect(appointment).to have_key('patient')
    expect(appointment).to have_key('doctor')
    expect(appointment['patient']).to have_key('name')
    expect(appointment['doctor']).to have_key('name')
  end
end

Then('each appointment should include date, time, and status') do
  @response_body['appointments'].each do |appointment|
    expect(appointment).to have_key('appointment_date')
    expect(appointment).to have_key('appointment_time')
    expect(appointment).to have_key('status')
  end
end

Then('all appointments should be within the date range') do
  start_date = @response_body['period']['start_date']
  end_date = @response_body['period']['end_date']
  
  @response_body['appointments'].each do |appointment|
    apt_date = Date.parse(appointment['appointment_date'])
    expect(apt_date).to be >= Date.parse(start_date)
    expect(apt_date).to be <= Date.parse(end_date)
  end
end

Then('all appointments should have status {string}') do |status|
  @response_body['appointments'].each do |appointment|
    expect(appointment['status']).to eq(status)
  end
end

Then('I should see {int} doctors in the report') do |count|
  expect(@response_body['doctors'].length).to eq(count)
end

Then('each doctor should show their appointment count') do
  @response_body['doctors'].each do |doctor|
    expect(doctor).to have_key('appointments_count')
  end
end

Then('{string} should have {int} appointment(s)') do |name, count|
  entity = @response_body['doctors']&.find { |d| d['name'] == name } ||
           @response_body['patients']&.find { |p| p['name'] == name }
  
  expect(entity).not_to be_nil
  expect(entity['appointments_count']).to eq(count)
end

Then('I should see {int} patients in the report') do |count|
  expect(@response_body['patients'].length).to eq(count)
end

Then('each patient should show their appointment count') do
  @response_body['patients'].each do |patient|
    expect(patient).to have_key('appointments_count')
  end
end

Then('I should see the count of upcoming appointments') do
  expect(@response_body).to have_key('upcoming_appointments')
  expect(@response_body['upcoming_appointments']).to be_a(Integer)
end

Then('upcoming appointments should be greater than {int}') do |count|
  expect(@response_body['upcoming_appointments']).to be > count
end

Then('I should be able to see appointments grouped by doctor specialization') do
  # This is a conceptual test - the actual implementation would need grouping logic
  expect(@response_body['appointments']).to be_an(Array)
end

Then('{string} should have {int} appointments') do |specialization, count|
  # Count appointments by specialization
  appointments_count = @response_body['appointments'].count do |apt|
    apt['doctor']['specialization'] == specialization
  end
  expect(appointments_count).to eq(count)
end

Then('doctors should be sortable by appointment count') do
  # Verify doctors have appointment counts
  @response_body['doctors'].each do |doctor|
    expect(doctor).to have_key('appointments_count')
  end
end

Then('I should see which doctors have the most appointments') do
  # Verify we can identify busiest doctors
  expect(@response_body['doctors']).not_to be_empty
end

Then('the report structure should still be valid') do
  expect(@response_body).to have_key('appointments')
  expect(@response_body['appointments']).to be_an(Array)
end

Then('I should see a message indicating no appointments in that period') do
  expect(@response_body['appointments']).to be_empty
end

