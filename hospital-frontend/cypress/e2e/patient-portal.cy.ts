/// <reference types="cypress" />

describe('Patient Portal E2E Tests', () => {
  beforeEach(() => {
    // Visit the application
    cy.visit('/')
    
    // Ensure we're on the Patient Portal
    cy.contains('button', 'Patient Portal').should('be.visible')
    cy.navigateToDashboard('patient')
    
    // Wait for the page to load
    cy.contains('h2', 'Patient Dashboard').should('be.visible')
  })

  describe('Patient Selection', () => {
    it('should display patient selector dropdown', () => {
      cy.get('select').first().should('be.visible')
      cy.get('select').first().find('option').should('have.length.greaterThan', 1)
    })

    it('should load patient data when selected', () => {
      cy.get('select').first().select(1) // Select first patient
      cy.wait(1000)
      cy.get('.patient-dashboard').should('be.visible')
    })
  })

  describe('Appointment Booking', () => {
    beforeEach(() => {
      // Select a patient
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display appointment booking form', () => {
      cy.contains('h3', 'Book New Appointment').should('be.visible')
      cy.get('select[name="doctor_id"]').should('be.visible')
      cy.get('input[type="date"]').should('be.visible')
      cy.get('input[type="time"]').should('be.visible')
      cy.get('textarea').should('be.visible')
      cy.contains('button', 'Book Appointment').should('be.visible')
    })

    it('should book a new appointment successfully', () => {
      // Fill in the form
      cy.get('select[name="doctor_id"]').select(1)
      
      // Set future date
      const futureDate = new Date()
      futureDate.setDate(futureDate.getDate() + 7)
      const dateString = futureDate.toISOString().split('T')[0]
      
      cy.get('input[type="date"]').type(dateString)
      cy.get('input[type="time"]').type('10:00')
      cy.get('textarea').type('E2E Test Appointment')
      
      // Submit the form
      cy.contains('button', 'Book Appointment').click()
      
      // Wait for success message or appointment to appear in list
      cy.wait(2000)
      
      // Verify appointment appears in the list
      cy.contains('E2E Test Appointment').should('be.visible')
    })

    it('should show validation for required fields', () => {
      // Try to submit without filling the form
      cy.contains('button', 'Book Appointment').click()
      
      // Form should not submit (browser validation)
      cy.get('select[name="doctor_id"]').should('be.visible')
    })
  })

  describe('View Appointments', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display appointments list', () => {
      cy.contains('h3', 'Your Appointments').should('be.visible')
    })

    it('should display appointment details', () => {
      // Check if appointments are displayed (if any exist)
      cy.get('body').then(($body) => {
        if ($body.find('.appointment-card').length > 0) {
          cy.get('.appointment-card').first().within(() => {
            cy.contains('Doctor:').should('be.visible')
            cy.contains('Date:').should('be.visible')
            cy.contains('Time:').should('be.visible')
            cy.get('.status-badge').should('be.visible')
          })
        }
      })
    })

    it('should display status badges with correct colors', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge').length > 0) {
          // Check that status badges have color classes
          cy.get('.status-badge').first().should('satisfy', ($el) => {
            const classes = $el.attr('class') || ''
            return classes.includes('pending') ||
                   classes.includes('confirmed') ||
                   classes.includes('cancelled') ||
                   classes.includes('completed')
          })
        }
      })
    })
  })

  describe('Cancel Appointment', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display cancel button for pending appointments', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.appointment-card').length > 0) {
          // Look for pending appointments
          cy.get('.status-badge.pending').parent().parent().within(() => {
            cy.contains('button', 'Cancel').should('be.visible')
          })
        }
      })
    })

    it('should cancel an appointment when cancel button is clicked', () => {
      // First, book a new appointment to cancel
      cy.get('select[name="doctor_id"]').select(1)

      const futureDate = new Date()
      futureDate.setDate(futureDate.getDate() + 10)
      const dateString = futureDate.toISOString().split('T')[0]

      cy.get('input[type="date"]').type(dateString)
      cy.get('input[type="time"]').type('15:00')
      cy.get('textarea').type('Appointment to Cancel')
      cy.contains('button', 'Book Appointment').click()

      cy.wait(2000)

      // Find and cancel the appointment
      cy.contains('.appointment-card', 'Appointment to Cancel').within(() => {
        cy.contains('button', 'Cancel').click()
      })

      cy.wait(2000)

      // Verify status changed to cancelled
      cy.contains('.appointment-card', 'Appointment to Cancel').within(() => {
        cy.get('.status-badge').should('contain', 'cancelled')
      })
    })
  })

  describe('Responsive Design', () => {
    it('should be responsive on mobile devices', () => {
      cy.viewport('iphone-x')
      cy.get('.patient-dashboard').should('be.visible')
    })

    it('should be responsive on tablet devices', () => {
      cy.viewport('ipad-2')
      cy.get('.patient-dashboard').should('be.visible')
    })
  })
})

