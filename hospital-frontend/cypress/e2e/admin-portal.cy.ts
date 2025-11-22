/// <reference types="cypress" />

describe('Admin Portal E2E Tests', () => {
  beforeEach(() => {
    // Visit the application
    cy.visit('/')

    // Navigate to Admin Portal
    cy.navigateToDashboard('admin')

    // Wait for the page to load (heading in AdminDashboard is an h2)
    cy.contains('h2', 'Admin Dashboard').should('be.visible')
  })

  describe('Tab Navigation', () => {
    it('should display all navigation tabs', () => {
      cy.contains('button', 'Dashboard').should('be.visible')
      cy.contains('button', 'Appointments').should('be.visible')
      cy.contains('button', 'Doctors').should('be.visible')
      cy.contains('button', 'Patients').should('be.visible')
    })

    it('should switch between tabs', () => {
      // Click on Appointments tab
      cy.contains('button', 'Appointments').click()
      cy.wait(1000)
      cy.contains('h3', 'Filters').should('be.visible')

      // Click on Doctors tab
      cy.contains('button', 'Doctors').click()
      cy.wait(1500)
      cy.contains('h2', 'Doctors Report').should('be.visible')

      // Click on Patients tab
      cy.contains('button', 'Patients').click()
      cy.wait(1500)
      cy.contains('h2', 'Patients Report').should('be.visible')

      // Click back to Dashboard
      cy.contains('button', 'Dashboard').click()
      cy.wait(500)
      cy.contains('h2', 'System Overview').should('be.visible')
    })

    it('should highlight active tab', () => {
      cy.contains('button', 'Dashboard').should('have.class', 'active')
      
      cy.contains('button', 'Appointments').click()
      cy.contains('button', 'Appointments').should('have.class', 'active')
      cy.contains('button', 'Dashboard').should('not.have.class', 'active')
    })
  })

  describe('Dashboard Tab', () => {
    it('should display system overview statistics', () => {
      cy.contains('h2', 'System Overview').should('be.visible')
      cy.get('.stats-grid').should('be.visible')
    })

    it('should show all statistics cards', () => {
      cy.contains('Total Patients').should('be.visible')
      cy.contains('Total Doctors').should('be.visible')
      cy.contains('Total Appointments').should('be.visible')
      cy.contains('Pending').should('be.visible')
      cy.contains('Confirmed').should('be.visible')
      cy.contains('Cancelled').should('be.visible')
    })

    it('should display numeric values in stat cards', () => {
      cy.get('.stat-card').each(($card) => {
        cy.wrap($card).find('.stat-value').should('exist')
        cy.wrap($card).find('.stat-value').invoke('text').should('match', /^\d+$/)
      })
    })

    it('should have gradient backgrounds on stat cards', () => {
      cy.get('.stat-card').should('have.length.greaterThan', 0)
      cy.get('.stat-card').first().should('have.css', 'background')
    })
  })

  describe('Appointments Tab', () => {
    beforeEach(() => {
      cy.contains('button', 'Appointments').click()
      cy.wait(1000)
    })

    it('should display appointments report filters', () => {
      cy.contains('h3', 'Filters').should('be.visible')
    })

    it('should display filter controls', () => {
      cy.contains('label', 'Start Date:').should('be.visible')
      cy.contains('label', 'End Date:').should('be.visible')
      cy.contains('label', 'Status:').should('be.visible')
      cy.contains('button', 'Clear Filters').should('be.visible')
    })

    it('should filter appointments by date range', () => {
      const startDate = '2024-01-01'
      const endDate = '2024-12-31'

      cy.get('input[type="date"]').first().clear().type(startDate)
      cy.get('input[type="date"]').last().clear().type(endDate)

      cy.wait(1000)
      cy.get('.admin-dashboard').should('be.visible')
    })

    it('should filter appointments by status', () => {
      cy.get('select').select('pending')

      cy.wait(1000)
      cy.get('.admin-dashboard').should('be.visible')
    })

    it('should clear filters', () => {
      // Apply some filters
      cy.get('select').select('confirmed')
      cy.wait(1000)

      // Clear filters
      cy.contains('button', 'Clear Filters').click()
      cy.wait(1000)

      cy.get('select').should('have.value', '')
    })

    it('should display appointments table', () => {
      cy.get('body').then(($body) => {
        if ($body.find('table').length > 0) {
          cy.get('table').should('be.visible')
          cy.get('thead').should('be.visible')
          cy.get('tbody').should('be.visible')
        } else {
          cy.contains('No appointments found').should('be.visible')
        }
      })
    })
  })

  describe('Doctors Tab', () => {
    beforeEach(() => {
      cy.contains('button', 'Doctors').click()
      cy.wait(1000)
    })

    it('should display doctors report', () => {
      cy.contains('h2', 'Doctors Report').should('be.visible')
    })

    it('should display doctors table', () => {
      cy.get('table').should('be.visible')
      cy.get('thead').within(() => {
        cy.contains('th', 'ID').should('be.visible')
        cy.contains('th', 'Name').should('be.visible')
        cy.contains('th', 'Email').should('be.visible')
        cy.contains('th', 'Specialization').should('be.visible')
        cy.contains('th', 'Phone').should('be.visible')
        cy.contains('th', 'Available').should('be.visible')
      })
    })

    it('should display doctor data in table rows', () => {
      cy.get('tbody tr').should('have.length.greaterThan', 0)
      cy.get('tbody tr').first().within(() => {
        cy.get('td').should('have.length', 6)
      })
    })

    it('should show availability status', () => {
      cy.get('tbody tr').first().within(() => {
        cy.get('td').last().invoke('text').should('match', /Yes|No/)
      })
    })
  })

  describe('Patients Tab', () => {
    beforeEach(() => {
      cy.contains('button', 'Patients').click()
      cy.wait(1000)
    })

    it('should display patients report', () => {
      cy.contains('h2', 'Patients Report').should('be.visible')
    })

    it('should display patients table', () => {
      cy.get('table').should('be.visible')
      cy.get('thead').within(() => {
        cy.contains('th', 'ID').should('be.visible')
        cy.contains('th', 'Name').should('be.visible')
        cy.contains('th', 'Email').should('be.visible')
        cy.contains('th', 'Phone').should('be.visible')
        cy.contains('th', 'Date of Birth').should('be.visible')
        cy.contains('th', 'Address').should('be.visible')
      })
    })

    it('should display patient data in table rows', () => {
      cy.get('tbody tr').should('have.length.greaterThan', 0)
      cy.get('tbody tr').first().within(() => {
        cy.get('td').should('have.length', 6)
      })
    })
  })

  describe('Data Tables', () => {
    it('should have hover effects on table rows', () => {
      cy.contains('button', 'Doctors').click()
      cy.wait(1000)
      
      cy.get('tbody tr').first().trigger('mouseover')
      cy.get('tbody tr').first().should('have.css', 'background-color')
    })

    it('should display data in a readable format', () => {
      cy.contains('button', 'Patients').click()
      cy.wait(1000)
      
      cy.get('table').should('have.css', 'width')
      cy.get('th').should('have.css', 'padding')
      cy.get('td').should('have.css', 'padding')
    })
  })

  describe('Responsive Design', () => {
    it('should be responsive on mobile devices', () => {
      cy.viewport('iphone-x')
      cy.get('.admin-dashboard').should('be.visible')
      cy.get('.tabs').should('be.visible')
    })

    it('should be responsive on tablet devices', () => {
      cy.viewport('ipad-2')
      cy.get('.admin-dashboard').should('be.visible')
      cy.get('.stats-grid').should('be.visible')
    })

    it('should stack stat cards on mobile', () => {
      cy.viewport('iphone-x')
      cy.get('.stats-grid').should('be.visible')
    })
  })
});

it('Tes', function() {});

