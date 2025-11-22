Feature: Admin Reporting
  As a hospital administrator
  I want to view comprehensive reports
  So that I can monitor hospital operations and make informed decisions

  Background:
    Given the following doctors exist:
      | name              | email                    | specialization | phone        |
      | Dr. Sarah Johnson | sarah.johnson@hospital.com | Cardiology     | +1-555-0101 |
      | Dr. Michael Chen  | michael.chen@hospital.com  | Neurology      | +1-555-0102 |
    And the following patients exist:
      | name          | email                | phone        | date_of_birth |
      | John Smith    | john.smith@email.com | +1-555-1001 | 1990-05-15    |
      | Jane Doe      | jane.doe@email.com   | +1-555-1002 | 1985-08-20    |
      | Bob Wilson    | bob.wilson@email.com | +1-555-1003 | 1978-03-10    |
    And the following appointments exist:
      | patient    | doctor            | date       | time  | status    |
      | John Smith | Dr. Sarah Johnson | 2025-12-01 | 10:00 | confirmed |
      | Jane Doe   | Dr. Michael Chen  | 2025-12-02 | 14:00 | pending   |
      | Bob Wilson | Dr. Sarah Johnson | 2025-12-03 | 09:00 | cancelled |
      | John Smith | Dr. Michael Chen  | 2025-12-05 | 11:00 | confirmed |

  Scenario: Admin views dashboard report
    When I request the admin dashboard report
    Then I should see the total number of patients is 3
    And I should see the total number of doctors is 2
    And I should see the total number of appointments is 4
    And I should see appointments by status:
      | status    | count |
      | pending   | 1     |
      | confirmed | 2     |
      | cancelled | 1     |
      | completed | 0     |

  Scenario: Admin views appointments report
    When I request the appointments report
    Then I should see 4 appointments in the report
    And each appointment should include patient and doctor information
    And each appointment should include date, time, and status

  Scenario: Admin filters appointments by date range
    When I request the appointments report from "2025-12-01" to "2025-12-03"
    Then I should see 3 appointments in the report
    And all appointments should be within the date range

  Scenario: Admin filters appointments by status
    When I request the appointments report with status "confirmed"
    Then I should see 2 appointments in the report
    And all appointments should have status "confirmed"

  Scenario: Admin views doctors report
    When I request the doctors report
    Then I should see 2 doctors in the report
    And each doctor should show their appointment count
    And "Dr. Sarah Johnson" should have 2 appointments
    And "Dr. Michael Chen" should have 2 appointments

  Scenario: Admin views patients report
    When I request the patients report
    Then I should see 3 patients in the report
    And each patient should show their appointment count
    And "John Smith" should have 2 appointments
    And "Jane Doe" should have 1 appointment
    And "Bob Wilson" should have 1 appointment

  Scenario: Admin views upcoming appointments
    When I request the admin dashboard report
    Then I should see the count of upcoming appointments
    And upcoming appointments should be greater than 0

  Scenario: Admin views appointments by specialization
    When I request the appointments report
    Then I should be able to see appointments grouped by doctor specialization
    And "Cardiology" should have 2 appointments
    And "Neurology" should have 2 appointments

  Scenario: Admin identifies busiest doctors
    When I request the doctors report
    Then doctors should be sortable by appointment count
    And I should see which doctors have the most appointments

  Scenario: Admin views empty report
    Given all appointments are deleted
    When I request the appointments report
    Then I should see 0 appointments in the report
    But the report structure should still be valid

  Scenario: Admin views report with date range having no appointments
    When I request the appointments report from "2026-01-01" to "2026-01-31"
    Then I should see 0 appointments in the report
    And I should see a message indicating no appointments in that period

