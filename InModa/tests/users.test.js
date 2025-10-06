const request = require('supertest');
const app = require('../backend/app'); // Asegúrate de exportar app en app.js

describe('Usuarios API', () => {
    it('Debería registrar un usuario', async () => {
        const res = await request(app)
            .post('/api/users/register')
            .send({name: 'Test', email: 'test@test.com', password: '123456'});
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message');
    });

    it('Debería iniciar sesión', async () => {
        const res = await request(app)
            .post('/api/users/login')
            .send({email: 'test@test.com', password: '123456'});
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });
});
