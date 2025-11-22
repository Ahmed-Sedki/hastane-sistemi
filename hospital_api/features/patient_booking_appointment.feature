Feature: Patient Booking Appointment
  As a patient
  I want to book an appointment with a doctor
  So that I can receive medical care

  Background:
    Given the following doctors exist:
      | name              | email                    | specialization | phone        |
      | Dr. Sarah Johnson | sarah.johnson@hospital.com | Cardiology     | +1-555-0101 |
      | Dr. Michael Chen  | michael.chen@hospital.com  | Neurology      | +1-555-0102 |
      | Dr. Emily Davis   | emily.davis@hospital.com   | Pediatrics     | +1-555-0103 |
    And the following patients exist:
      | name          | email                | phone        | date_of_birth |
      | John Smith    | john.smith@email.com | +1-555-1001 | 1990-05-15    |
      | Jane Doe      | jane.doe@email.com   | +1-555-1002 | 1985-08-20    |

  Scenario: Patient successfully books an appointment
    Given I am a patient named "John Smith"
    When I book an appointment with "Dr. Sarah Johnson" for "2025-12-01" at "10:00"
    Then the appointment should be created successfully
    And the appointment status should be "pending"
    And I should receive a confirmation message

  Scenario: Patient books appointment with specific specialization
    Given I am a patient named "Jane Doe"
    When I search for available doctors in "Cardiology"
    Then I should see "Dr. Sarah Johnson" in the results
    When I book an appointment with "Dr. Sarah Johnson" for "2025-12-02" at "14:00"
    Then the appointment should be created successfully

  Scenario: Patient cannot book appointment at already booked time
    Given I am a patient named "John Smith"
    And "Dr. Sarah Johnson" has an appointment on "2025-12-01" at "10:00"
    When I try to book an appointment with "Dr. Sarah Johnson" for "2025-12-01" at "10:00"
    Then the appointment should not be created
    And I should see an error message "Doctor is not available at this time"

  Scenario: Patient views their appointments
    Given I am a patient named "John Smith"
    And I have the following appointments:
      | doctor            | date       | time  | status    |
      | Dr. Sarah Johnson | 2025-12-01 | 10:00 | confirmed |
      | Dr. Michael Chen  | 2025-12-05 | 14:00 | pending   |
    When I view my appointments
    Then I should see 2 appointments
    And I should see an appointment with "Dr. Sarah Johnson" on "2025-12-01"

  Scenario: Patient cancels an appointment
    Given I am a patient named "John Smith"
    And I have an appointment with "Dr. Sarah Johnson" on "2025-12-01" at "10:00"
    When I cancel the appointment
    Then the appointment status should be "cancelled"
    And I should receive a cancellation confirmation

  Scenario: Patient books appointment with notes
    Given I am a patient named "Jane Doe"
    When I book an appointment with "Dr. Emily Davis" for "2025-12-03" at "09:00" with notes "Annual checkup"
    Then the appointment should be created successfully
    And the appointment should have notes "Annual checkup"

  Scenario: Patient cannot book appointment in the past
    Given I am a patient named "John Smith"
    When I try to book an appointment with "Dr. Sarah Johnson" for "2020-01-01" at "10:00"
    Then the appointment should not be created
    And I should see an error message about past dates

