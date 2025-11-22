# Common step definitions shared across features

Given('the following doctors exist:') do |table|
  table.hashes.each do |row|
    Doctor.create!(
      name: row['name'],
      email: row['email'],
      specialization: row['specialization'],
      phone: row['phone']
    )
  end
end

Given('the following patients exist:') do |table|
  table.hashes.each do |row|
    Patient.create!(
      name: row['name'],
      email: row['email'],
      phone: row['phone'],
      date_of_birth: Date.parse(row['date_of_birth'])
    )
  end
end

Given('the following appointments exist:') do |table|
  table.hashes.each do |row|
    patient = Patient.find_by(name: row['patient'])
    doctor = Doctor.find_by(name: row['doctor'])
    
    Appointment.create!(
      patient: patient,
      doctor: doctor,
      appointment_date: Date.parse(row['date']),
      appointment_time: row['time'],
      status: row['status']
    )
  end
end

Given('all appointments are deleted') do
  Appointment.destroy_all
end

