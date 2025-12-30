import { faker } from '@faker-js/faker';

const nomeFaker = faker.person.firstName();

const emailFaker = faker.internet.email()

Cypress.Commands.add('listarUser', () => {
    const email = Cypress.env('emailUser')
    const nome = Cypress.env('nomeUser')


    cy.request({
        method: 'GET',
        url: `https://serverest.dev/usuarios?email=${email}`



    }).then((response) => {
        cy.log(JSON.stringify(response.body))
        expect(response.status).to.eq(200)
        expect(response.body.usuarios[0].email).to.eq(`${email}`)
        expect(response.body.usuarios[0].nome).to.eq(`${nome}`)
        expect(response.body.usuarios[0].password).to.eq('teste')


        if (response.body.quantidade > 0) {
            cy.log('Usuário foi cadastrado com sucesso!')
            cy.log('Email:',email)
              cy.log('Nome:',nome)
            const idUser = response.body.usuarios[0]._id
            Cypress.env('idUsuario', idUser)

        } else {
            cy.log('O usuário não foi cadastrado com sucesso!')
        }





    })

})

Cypress.Commands.add('criaUser', () => {
    cy.request({
        method: 'POST',
        url: 'https://serverest.dev/usuarios',
        body: {
            "nome": nomeFaker,
            "email": emailFaker,
            "password": "teste",
            "administrador": "true"
        }



    }).then((response) => {
        //    cy.log(JSON.stringify(response.body)) 
        expect(response.status).to.eq(201)
        Cypress.env('emailUser', emailFaker)
        Cypress.env('nomeUser', nomeFaker)
    })

})

Cypress.Commands.add('deleteUser', () => {
    const iduser = Cypress.env('idUsuario')

    cy.request({
        method: 'DELETE',
        url: `https://serverest.dev/usuarios/${iduser}`,


    }).then((response) => {
        //    cy.log(JSON.stringify(response.body)) 
        expect(response.status).to.eq(200)

    })


})