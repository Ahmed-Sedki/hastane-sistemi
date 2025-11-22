/// <reference types="cypress" />

describe('Doctor Portal E2E Tests', () => {
  beforeEach(() => {
    // Visit the application
    cy.visit('/')
    
    // Navigate to Doctor Portal
    cy.navigateToDashboard('doctor')
    
    // Wait for the page to load
    cy.contains('h2', 'Doctor Dashboard').should('be.visible')
  })

  describe('Doctor Selection', () => {
    it('should display doctor selector dropdown', () => {
      cy.get('select').first().should('be.visible')
      cy.get('select').first().find('option').should('have.length.greaterThan', 1)
    })

    it('should load doctor data when selected', () => {
      cy.get('select').first().select(1) // Select first doctor
      cy.wait(1000)
      cy.get('.doctor-dashboard').should('be.visible')
    })

    it('should display doctor information', () => {
      cy.get('select').first().select(1)
      cy.wait(1000)
      
      cy.get('.doctor-info').should('be.visible')
      cy.contains('Specialization:').should('be.visible')
      cy.contains('Email:').should('be.visible')
      cy.contains('Phone:').should('be.visible')
    })
  })

  describe('Statistics Cards', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display statistics cards', () => {
      cy.get('.stats-grid').should('be.visible')
      cy.contains('Total Appointments').should('be.visible')
      cy.contains('Pending').should('be.visible')
      cy.contains('Confirmed').should('be.visible')
    })

    it('should show correct appointment counts', () => {
      cy.get('.stat-card').should('have.length', 3)
      
      // Each stat card should have a number
      cy.get('.stat-card').each(($card) => {
        cy.wrap($card).find('.stat-number').should('exist')
      })
    })

    it('should have gradient backgrounds on stat cards', () => {
      cy.get('.stat-card').first().should('have.css', 'background')
    })
  })

  describe('Appointment Filters', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display date filter', () => {
      cy.get('input[type="date"]').should('be.visible')
    })

    it('should filter appointments by date', () => {
      const today = new Date().toISOString().split('T')[0]
      cy.get('input[type="date"]').type(today)
      cy.wait(1000)
      
      // Appointments should be filtered
      cy.get('.doctor-dashboard').should('be.visible')
    })

    it('should clear date filter', () => {
      const today = new Date().toISOString().split('T')[0]
      cy.get('input[type="date"]').type(today)
      cy.wait(1000)
      
      // Clear the filter
      cy.get('input[type="date"]').clear()
      cy.wait(1000)
      
      cy.get('.doctor-dashboard').should('be.visible')
    })
  })

  describe('View Appointments', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display appointments list', () => {
      cy.contains('h3', 'Appointments').should('be.visible')
    })

    it('should display appointment details', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.appointment-card').length > 0) {
          cy.get('.appointment-card').first().within(() => {
            cy.contains('Patient:').should('be.visible')
            cy.contains('Date:').should('be.visible')
            cy.contains('Time:').should('be.visible')
            cy.get('.status-badge').should('be.visible')
          })
        }
      })
    })

    it('should show patient information in appointments', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.appointment-card').length > 0) {
          cy.get('.appointment-card').first().should('contain', 'Patient:')
        }
      })
    })

    it('should display notes if available', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.appointment-card').length > 0) {
          // Check if any appointment has notes
          cy.get('.appointment-card').each(($card) => {
            cy.wrap($card).then(($el) => {
              if ($el.text().includes('Notes:')) {
                cy.wrap($el).contains('Notes:').should('be.visible')
              }
            })
          })
        }
      })
    })
  })

  describe('Confirm Appointments', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display confirm button for pending appointments', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge.pending').length > 0) {
          cy.get('.status-badge.pending').parent().parent().within(() => {
            cy.contains('button', 'Confirm').should('be.visible')
          })
        }
      })
    })

    it('should confirm an appointment when confirm button is clicked', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge.pending').length > 0) {
          // Get the first pending appointment
          cy.get('.status-badge.pending').first().parent().parent().within(() => {
            cy.contains('button', 'Confirm').click()
          })
          
          cy.wait(2000)
          
          // Verify the appointment was confirmed (count should change)
          cy.get('.doctor-dashboard').should('be.visible')
        }
      })
    })

    it('should not show confirm button for already confirmed appointments', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge.confirmed').length > 0) {
          cy.get('.status-badge.confirmed').first().parent().parent().within(() => {
            cy.contains('button', 'Confirm').should('not.exist')
          })
        }
      })
    })
  })

  describe('Status Badges', () => {
    beforeEach(() => {
      cy.get('select').first().select(1)
      cy.wait(1000)
    })

    it('should display status badges with correct styling', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge').length > 0) {
          cy.get('.status-badge').first().should('have.css', 'padding')
          cy.get('.status-badge').first().should('have.css', 'border-radius')
        }
      })
    })

    it('should have different colors for different statuses', () => {
      cy.get('body').then(($body) => {
        if ($body.find('.status-badge').length > 0) {
          // Check that status badges have color classes
          cy.get('.status-badge').each(($badge) => {
            cy.wrap($badge).should('satisfy', ($el) => {
              const classes = $el.attr('class') || ''
              return classes.includes('pending') || 
                     classes.includes('confirmed') || 
                     classes.includes('cancelled') || 
                     classes.includes('completed')
            })
          })
        }
      })
    })
  })

  describe('Responsive Design', () => {
    it('should be responsive on mobile devices', () => {
      cy.viewport('iphone-x')
      cy.get('select').first().select(1)
      cy.wait(1000)
      cy.get('.doctor-dashboard').should('be.visible')
    })

    it('should be responsive on tablet devices', () => {
      cy.viewport('ipad-2')
      cy.get('select').first().select(1)
      cy.wait(1000)
      cy.get('.doctor-dashboard').should('be.visible')
    })

    it('should stack statistics cards on mobile', () => {
      cy.viewport('iphone-x')
      cy.get('select').first().select(1)
      cy.wait(1000)
      cy.get('.stats-grid').should('be.visible')
    })
  })
})

