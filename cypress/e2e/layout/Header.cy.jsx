describe('Header E2E', () => {
  beforeEach(() => {
    cy.visit('/'); // Visita a página inicial para garantir que o Header esteja presente
  });

  it('deve exibir o nome da empresa', () => {
    cy.get('.logo-link h1').should('contain', 'Minha Empresa');
  });

  it('deve ter links de navegação para todas as páginas', () => {
    cy.get('.main-nav ul li').as('navItems');

    cy.get('@navItems').eq(0).find('a').should('contain', 'Home').and('have.attr', 'href', '/');
    cy.get('@navItems').eq(1).find('a').should('contain', 'Quem Somos').and('have.attr', 'href', '/quem-somos');
    cy.get('@navItems').eq(2).find('a').should('contain', 'Produtos').and('have.attr', 'href', '/produtos');
    cy.get('@navItems').eq(3).find('a').should('contain', 'Serviços').and('have.attr', 'href', '/servicos');
    cy.get('@navItems').eq(4).find('a').should('contain', 'Contato').and('have.attr', 'href', '/contato');
  });

  it('deve navegar para a página "Quem Somos" ao clicar no link', () => {
    cy.get('.main-nav ul li').eq(1).find('a').click();
    cy.url().should('include', '/quem-somos');
    cy.get('h2').should('contain', 'Quem Somos');
  });

  it('deve navegar para a página "Produtos" ao clicar no link', () => {
    cy.get('.main-nav ul li').eq(2).find('a').click();
    cy.url().should('include', '/produtos');
    cy.get('h2').should('contain', 'Nossos Produtos');
  });
});
