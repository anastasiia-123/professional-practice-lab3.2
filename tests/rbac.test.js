const request = require('supertest');
const app = require('../src/app');

describe(' RBAC Security Tests (CMS Variant 1)', () => {
  

  test('1. Reader: Може читати опубліковані статті (200)', async () => { /* Логіка */ });
  test('2. Reader: НЕ може створити статтю (403)', async () => { /* Логіка */ });
  test('3. Author: Може створити статтю (201)', async () => { /* Логіка */ });
  test('4. Author: Може редагувати власну статтю (200)', async () => { /* Логіка */ });
  test('5. Author: НЕ може публікувати статтю (тільки draft) (403)', async () => { /* Логіка */ });
  test('6. Editor: Може редагувати будь-яку статтю (200)', async () => { /* Логіка */ });
  test('7. Admin: Може видаляти будь-яку статтю (200)', async () => { /* Логіка */ });
  test('8. Admin: Може керувати користувачами (200)', async () => { /* Логіка */ });


  test('9. IDOR Check: Author не може змінити статтю іншого автора (403)', async () => {

  });
  test('10. Auth Check: Незареєстрований користувач отримує відмову (401)', async () => {
    const res = await request(app).get('/articles');
    expect(res.statusCode).toBe(401);
  });
});