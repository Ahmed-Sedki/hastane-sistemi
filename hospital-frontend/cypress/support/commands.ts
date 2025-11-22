/// <reference types="cypress" />

// ***********************************************
// Custom commands for Hospital Management System
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to select a patient from the dropdown
       * @example cy.selectPatient('John Doe')
       */
      selectPatient(patientName: string): Chainable<void>
      
      /**
       * Custom command to select a doctor from the dropdown
       * @example cy.selectDoctor('Dr. Smith')
       */
      selectDoctor(doctorName: string): Chainable<void>
      
      /**
       * Custom command to navigate to a specific dashboard
       * @example cy.navigateToDashboard('patient')
       */
      navigateToDashboard(dashboard: 'patient' | 'doctor' | 'admin'): Chainable<void>
      
      /**
       * Custom command to book an appointment
       * @example cy.bookAppointment({ patient: 'John Doe', doctor: 'Dr. Smith', date: '2024-01-15', time: '10:00', notes: 'Test' })
       */
      bookAppointment(data: {
        patient: string
        doctor: string
        date: string
        time: string
        notes?: string
      }): Chainable<void>
      
      /**
       * Custom command to wait for API response
       * @example cy.waitForApi('@getPatients')
       */
      waitForApi(alias: string): Chainable<void>
    }
  }
}

// Select patient from dropdown
Cypress.Commands.add('selectPatient', (patientName: string) => {
  cy.get('select').first().select(patientName)
  cy.wait(500) // Wait for data to load
})

// Select doctor from dropdown
Cypress.Commands.add('selectDoctor', (doctorName: string) => {
  cy.get('select').contains('option', doctorName).parent().select(doctorName)
})

// Navigate to dashboard
Cypress.Commands.add('navigateToDashboard', (dashboard: 'patient' | 'doctor' | 'admin') => {
  const dashboardMap = {
    patient: 'Patient Portal',
    doctor: 'Doctor Portal',
    admin: 'Admin Portal'
  }
  const titleMap = {
    patient: 'Patient Dashboard',
    doctor: 'Doctor Dashboard',
    admin: 'Admin Dashboard'
  }
  cy.contains('button', dashboardMap[dashboard]).click()
  // Wait for the dashboard title to appear (with increased timeout for API calls)
  cy.contains('h2', titleMap[dashboard], { timeout: 15000 }).should('be.visible')
})

// Book appointment
Cypress.Commands.add('bookAppointment', (data) => {
  cy.selectPatient(data.patient)
  cy.get('select[name="doctor_id"]').select(data.doctor)
  cy.get('input[type="date"]').type(data.date)
  cy.get('input[type="time"]').type(data.time)
  if (data.notes) {
    cy.get('textarea').type(data.notes)
  }
  cy.contains('button', 'Book Appointment').click()
})

// Wait for API
Cypress.Commands.add('waitForApi', (alias: string) => {
  cy.wait(alias)
})

export {}

