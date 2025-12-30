
describe('Testando a primeira API', () => {


    it('Modelos de cy.request', () => {

        //MODELO 1
        // cy.request('GET', 'https://serverest.dev/usuarios')

        //MODELO 2
        cy.request({
            method: 'GET',
            url: 'https://serverest.dev/produtos',
            headers: {
                'content-type': 'application/json; charset=utf-8',
            },
            // body: {
            //     "email": "fulano@qa.com",
            //     "password": "teste"
            // }


        }).then((response) => {
           cy.log(JSON.stringify(response.body)) 
            expect(response.status).to.eq(200)

        })



    })

})