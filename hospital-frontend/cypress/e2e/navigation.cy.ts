/// <reference types="cypress" />

describe('Application Navigation E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  describe('Initial Load', () => {
    it('should load the application successfully', () => {
      cy.contains('Hospital Management System').should('be.visible')
    })

    it('should display the header', () => {
      cy.get('header').should('be.visible')
      cy.contains('h1', 'Hospital Management System').should('be.visible')
    })

    it('should display navigation tabs', () => {
      cy.contains('button', 'Patient Portal').should('be.visible')
      cy.contains('button', 'Doctor Portal').should('be.visible')
      cy.contains('button', 'Admin Portal').should('be.visible')
    })

    it('should display footer', () => {
      cy.get('footer').should('be.visible')
      cy.contains('© 2024 Hospital Management System').should('be.visible')
    })

    it('should default to Patient Portal', () => {
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
    })
  })

  describe('Portal Navigation', () => {
    it('should navigate to Patient Portal', () => {
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      cy.contains('button', 'Patient Portal').should('have.class', 'active')
    })

    it('should navigate to Doctor Portal', () => {
      cy.navigateToDashboard('doctor')
      cy.contains('h2', 'Doctor Dashboard').should('be.visible')
      cy.contains('button', 'Doctor Portal').should('have.class', 'active')
    })

    it('should navigate to Admin Portal', () => {
      cy.navigateToDashboard('admin')
      cy.contains('h2', 'Admin Dashboard').should('be.visible')
      cy.contains('button', 'Admin Portal').should('have.class', 'active')
    })

    it('should switch between portals smoothly', () => {
      // Start at Patient Portal
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      
      // Switch to Doctor Portal
      cy.navigateToDashboard('doctor')
      cy.contains('h2', 'Doctor Dashboard').should('be.visible')
      cy.contains('h2', 'Patient Dashboard').should('not.exist')
      
      // Switch to Admin Portal
      cy.navigateToDashboard('admin')
      cy.contains('h2', 'Admin Dashboard').should('be.visible')
      cy.contains('h2', 'Doctor Dashboard').should('not.exist')
      
      // Switch back to Patient Portal
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      cy.contains('h2', 'Admin Dashboard').should('not.exist')
    })
  })

  describe('Active Tab Highlighting', () => {
    it('should highlight Patient Portal tab when active', () => {
      cy.navigateToDashboard('patient')
      cy.contains('button', 'Patient Portal').should('have.class', 'active')
      cy.contains('button', 'Doctor Portal').should('not.have.class', 'active')
      cy.contains('button', 'Admin Portal').should('not.have.class', 'active')
    })

    it('should highlight Doctor Portal tab when active', () => {
      cy.navigateToDashboard('doctor')
      cy.contains('button', 'Doctor Portal').should('have.class', 'active')
      cy.contains('button', 'Patient Portal').should('not.have.class', 'active')
      cy.contains('button', 'Admin Portal').should('not.have.class', 'active')
    })

    it('should highlight Admin Portal tab when active', () => {
      cy.navigateToDashboard('admin')
      cy.contains('button', 'Admin Portal').should('have.class', 'active')
      cy.contains('button', 'Patient Portal').should('not.have.class', 'active')
      cy.contains('button', 'Doctor Portal').should('not.have.class', 'active')
    })
  })

  describe('UI Consistency', () => {
    it('should maintain header across all portals', () => {
      cy.navigateToDashboard('patient')
      cy.get('header').should('be.visible')
      
      cy.navigateToDashboard('doctor')
      cy.get('header').should('be.visible')
      
      cy.navigateToDashboard('admin')
      cy.get('header').should('be.visible')
    })

    it('should maintain footer across all portals', () => {
      cy.navigateToDashboard('patient')
      cy.get('footer').should('be.visible')
      
      cy.navigateToDashboard('doctor')
      cy.get('footer').should('be.visible')
      
      cy.navigateToDashboard('admin')
      cy.get('footer').should('be.visible')
    })

    it('should maintain navigation tabs across all portals', () => {
      cy.navigateToDashboard('patient')
      cy.get('.nav-tabs').should('be.visible')
      
      cy.navigateToDashboard('doctor')
      cy.get('.nav-tabs').should('be.visible')
      
      cy.navigateToDashboard('admin')
      cy.get('.nav-tabs').should('be.visible')
    })
  })

  describe('Responsive Navigation', () => {
    it('should be navigable on mobile devices', () => {
      cy.viewport('iphone-x')
      
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      
      cy.navigateToDashboard('doctor')
      cy.contains('h2', 'Doctor Dashboard').should('be.visible')
      
      cy.navigateToDashboard('admin')
      cy.contains('h2', 'Admin Dashboard').should('be.visible')
    })

    it('should be navigable on tablet devices', () => {
      cy.viewport('ipad-2')
      
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      
      cy.navigateToDashboard('doctor')
      cy.contains('h2', 'Doctor Dashboard').should('be.visible')
      
      cy.navigateToDashboard('admin')
      cy.contains('h2', 'Admin Dashboard').should('be.visible')
    })
  })

  describe('Performance', () => {
    it('should load portals quickly', () => {
      const startTime = Date.now()
      cy.navigateToDashboard('patient')
      cy.contains('h2', 'Patient Dashboard').should('be.visible')
      const endTime = Date.now()
      
      expect(endTime - startTime).to.be.lessThan(3000)
    })

    it('should switch portals without page reload', () => {
      cy.window().then((win) => {
        const initialPerformance = win.performance.navigation.type
        
        cy.navigateToDashboard('doctor')
        cy.navigateToDashboard('admin')
        cy.navigateToDashboard('patient')
        
        cy.window().then((newWin) => {
          expect(newWin.performance.navigation.type).to.equal(initialPerformance)
        })
      })
    })
  })

  describe('Accessibility', () => {
    it('should have accessible navigation buttons', () => {
      cy.get('.nav-tabs button').each(($btn) => {
        cy.wrap($btn).should('have.attr', 'type', 'button')
      })
    })

    it('should support keyboard navigation', () => {
      // Test that navigation buttons can be focused and activated with keyboard
      cy.get('.nav-tabs button').first().focus()
      cy.focused().should('contain.text', 'Patient Portal')

      cy.get('.nav-tabs button').eq(1).focus()
      cy.focused().should('contain.text', 'Doctor Portal')

      cy.get('.nav-tabs button').eq(2).focus()
      cy.focused().should('contain.text', 'Admin Portal')
    })
  })
})

