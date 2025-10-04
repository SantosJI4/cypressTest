/// <reference types='cypress' />

describe("Teste para a home", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
  });

  it("Deve incluir informações no formulário", () => {
    cy.get('input[type="text"]').type("iury santos");
    cy.get('input[type="email"]').type("dlac@gmail.com");
    cy.get('input[type="tel"]').type("11998642346");
    cy.contains("Adicionar").click();
    cy.screenshot("teste-incluir");
  });

  it("Deve alterar a informação da lista", () => {
    cy.get(":nth-child(2) > .sc-gueYoa > .edit").click();
    cy.get('input[type="text"]').clear().type("maiara naul");
    cy.get('input[type="email"]').clear().type("mayaranau@rus.com.br");
    cy.get('input[type="tel"]').clear().type("1198374486564");
    cy.get(".alterar").click();
    cy.screenshot("teste-editar");
  });

  it("Deve remover um contato da lista", () => {
    cy.get(":nth-child(3) > .sc-gueYoa > .delete").click();
    cy.screenshot("teste-remover");
  });
});