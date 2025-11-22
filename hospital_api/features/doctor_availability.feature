Feature: Doctor Availability
  As a patient or admin
  I want to check doctor availability
  So that I can book appointments at convenient times

  Background:
    Given the following doctors exist:
      | name              | email                    | specialization | phone        |
      | Dr. Sarah Johnson | sarah.johnson@hospital.com | Cardiology     | +1-555-0101 |
      | Dr. Michael Chen  | michael.chen@hospital.com  | Neurology      | +1-555-0102 |
      | Dr. Emily Davis   | emily.davis@hospital.com   | Pediatrics     | +1-555-0103 |
      | Dr. Robert Wilson | robert.wilson@hospital.com | Cardiology     | +1-555-0104 |

  Scenario: Check all available doctors for today
    When I check available doctors for today
    Then I should see 4 available doctors
    And the response should include doctor names and specializations

  Scenario: Check available doctors for specific date
    When I check available doctors for "2025-12-01"
    Then I should see 4 available doctors
    And all doctors should be available for that date

  Scenario: Check available doctors by specialization
    When I check available doctors in "Cardiology"
    Then I should see 2 available doctors
    And I should see "Dr. Sarah Johnson" in the results
    And I should see "Dr. Robert Wilson" in the results
    But I should not see "Dr. Michael Chen" in the results

  Scenario: Check available doctors for specific time slot
    Given "Dr. Sarah Johnson" has an appointment on "2025-12-01" at "10:00"
    When I check available doctors for "2025-12-01" at "10:00"
    Then I should see 3 available doctors
    And I should not see "Dr. Sarah Johnson" in the results
    But I should see "Dr. Michael Chen" in the results

  Scenario: Check available doctors with multiple filters
    Given "Dr. Sarah Johnson" has an appointment on "2025-12-01" at "10:00"
    When I check available doctors in "Cardiology" for "2025-12-01" at "10:00"
    Then I should see 1 available doctor
    And I should see "Dr. Robert Wilson" in the results
    But I should not see "Dr. Sarah Johnson" in the results

  Scenario: All doctors busy at specific time
    Given all doctors have appointments on "2025-12-01" at "14:00"
    When I check available doctors for "2025-12-01" at "14:00"
    Then I should see 0 available doctors
    And I should receive a message about no availability

  Scenario: Check availability for multiple time slots
    Given "Dr. Sarah Johnson" has appointments:
      | date       | time  |
      | 2025-12-01 | 09:00 |
      | 2025-12-01 | 10:00 |
      | 2025-12-01 | 11:00 |
    When I check available doctors for "2025-12-01" at "09:00"
    Then I should not see "Dr. Sarah Johnson" in the results
    When I check available doctors for "2025-12-01" at "15:00"
    Then I should see "Dr. Sarah Johnson" in the results

  Scenario: Cancelled appointments don't affect availability
    Given "Dr. Sarah Johnson" has a cancelled appointment on "2025-12-01" at "10:00"
    When I check available doctors for "2025-12-01" at "10:00"
    Then I should see "Dr. Sarah Johnson" in the results

  Scenario: Only confirmed and pending appointments affect availability
    Given "Dr. Michael Chen" has appointments:
      | date       | time  | status    |
      | 2025-12-01 | 10:00 | confirmed |
      | 2025-12-01 | 11:00 | pending   |
      | 2025-12-01 | 14:00 | cancelled |
      | 2025-12-01 | 15:00 | completed |
    When I check available doctors for "2025-12-01" at "10:00"
    Then I should not see "Dr. Michael Chen" in the results
    When I check available doctors for "2025-12-01" at "11:00"
    Then I should not see "Dr. Michael Chen" in the results
    When I check available doctors for "2025-12-01" at "14:00"
    Then I should see "Dr. Michael Chen" in the results
    When I check available doctors for "2025-12-01" at "15:00"
    Then I should see "Dr. Michael Chen" in the results

