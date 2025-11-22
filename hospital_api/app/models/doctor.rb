class Doctor < ApplicationRecord
  # Associations
  has_many :appointments, dependent: :destroy
  has_many :patients, through: :appointments

  # Validations
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :specialization, presence: true
  validates :phone, presence: true

  # Check if doctor is available at a specific date and time
  def available?(date, time)
    !appointments.exists?(appointment_date: date, appointment_time: time, status: ['confirmed', 'pending'])
  end
end
