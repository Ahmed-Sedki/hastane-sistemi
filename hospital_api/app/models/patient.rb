class Patient < ApplicationRecord
  # Associations
  has_many :appointments, dependent: :destroy
  has_many :doctors, through: :appointments

  # Validations
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, presence: true
  validates :date_of_birth, presence: true
end
