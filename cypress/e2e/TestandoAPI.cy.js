describe('Testando a primeira API', () => {


  it('METODO GET', () => {

    cy.listarUser()


  })

  it.only('METODO POST', () => {

    cy.criaUser()
    cy.listarUser()
    cy.deleteUser()

  })

  it.skip('METODO DELETE', () => {

    cy.deleteUser()

  })


})