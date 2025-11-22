class Admin < ApplicationRecord
  # Validations
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :role, presence: true, inclusion: { in: %w[super_admin admin manager] }

  # Default role
  after_initialize :set_default_role, if: :new_record?

  private

  def set_default_role
    self.role ||= 'admin'
  end
end
