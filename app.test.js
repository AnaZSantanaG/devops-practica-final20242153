const request = require('supertest');
const app = require('./app');

describe('Prueba de ruta raiz', () => {
    test('Debe responder con un estado 200 y el testo "Hola Mundo."', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Hola Mundo.');
    });
});