class Appointment < ApplicationRecord
  # Associations
  belongs_to :patient
  belongs_to :doctor

  # Validations
  validates :appointment_date, presence: true
  validates :appointment_time, presence: true
  validates :status, presence: true, inclusion: { in: %w[pending confirmed cancelled completed] }

  # Custom validation to prevent double booking
  validate :doctor_must_be_available

  # Default status
  after_initialize :set_default_status, if: :new_record?

  # Scopes
  scope :upcoming, -> { where('appointment_date >= ?', Date.today).order(:appointment_date, :appointment_time) }
  scope :past, -> { where('appointment_date < ?', Date.today).order(appointment_date: :desc) }
  scope :by_status, ->(status) { where(status: status) }

  private

  def set_default_status
    self.status ||= 'pending'
  end

  def doctor_must_be_available
    if doctor && appointment_date && appointment_time
      existing = Appointment.where(
        doctor_id: doctor_id,
        appointment_date: appointment_date,
        appointment_time: appointment_time,
        status: ['confirmed', 'pending']
      ).where.not(id: id)

      if existing.exists?
        errors.add(:base, 'Doctor is not available at this time')
      end
    end
  end
end
