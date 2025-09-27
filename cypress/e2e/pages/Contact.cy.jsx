describe('Contact Page E2E', () => {
  beforeEach(() => {
    cy.visit('/contato');
  });

  it('deve exibir o título "Entre em Contato"', () => {
    cy.get('.hero-contact h2').should('contain', 'Entre em Contato');
  });

  it('deve exibir informações de contato e localização', () => {
    cy.get('.contact-details h3').eq(0).should('contain', 'Informações de Contato');
    cy.get('.contact-details p').should('contain', 'Endereço:');
    cy.get('.contact-details p').should('contain', 'Telefone:');
    cy.get('.contact-details p').should('contain', 'Email:');
    cy.get('.contact-details h3').eq(1).should('contain', 'Localização');
    cy.get('.contact-details img').should('be.visible').and('have.attr', 'alt', 'Escritório');
  });

  it('deve permitir preencher e enviar o formulário de contato', () => {
    cy.get('.contact-form-section h2').should('contain', 'Envie-nos uma Mensagem');

    cy.get('input[name="name"]').type('Nome de Teste');
    cy.get('input[name="email"]').type('teste@cypress.com');
    cy.get('input[name="subject"]').type('Assunto de Teste');
    cy.get('textarea[name="message"]').type('Esta é uma mensagem de teste do Cypress.');

    cy.get('button[type="submit"]').click();

    // Verifica se o alerta de sucesso é exibido
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Mensagem enviada com sucesso! Em breve entraremos em contato.');
    });

    // Verifica se os campos foram limpos após o envio
    cy.get('input[name="name"]').should('have.value', '');
    cy.get('input[name="email"]').should('have.value', '');
    cy.get('input[name="subject"]').should('have.value', '');
    cy.get('textarea[name="message"]').should('have.value', '');
  });
});
