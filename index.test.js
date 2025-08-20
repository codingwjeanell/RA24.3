const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
  it('should display Hello World on the main page', async () => {
    const response = await request(app).get('/');
    expect(response.text).toBe('Hello World');
    expect(response.status).toBe(200);
  });
});
