/* global describe, test, expect */
const accountController = require('./account.controller.js');
const bookstoreController = require('./bookstore.controller.js');

describe("Тести Bookstore через контролери", () => {
    const credentials = {
        userName: "testUserAnna",
        password: "!jGVb2serdtCLut"
    };
    
    let token = "";
    let userId = "";

    const isbn1 = "9781449325862"; // книга 1
    const isbn2 = "9781449331818"; // книга 2

    test("Отримання токену", async () => {
        const response = await accountController.generateToken(credentials);
        expect(response.status).toBe(200);
        expect(response.data.status).toBe("Success");
        token = response.data.token;
    });

    test("Логін користувача", async () => {
        const response = await accountController.login(credentials);
        expect(response.status).toBe(200);
        userId = response.data.userId;
    });

    test("Перевірка профілю", async () => {
        const response = await accountController.getUserProfile(userId, token);
        expect(response.status).toBe(200);
        expect(response.data.username).toBe(credentials.userName);
    });

    test("Отримання списку книг", async () => {
        const response = await bookstoreController.getAllBooks();
        expect(response.status).toBe(200);
        expect(response.data.books.length).toBeGreaterThan(0);
    });

    test("Додавання книги", async () => {
        try {
            const response = await bookstoreController.addBook(userId, token, isbn1);
            expect(response.status).toBe(201);
        } catch (error) {
            // якщо вже є в кошику
            expect(error.response.status).toBe(400);
        }
    });

    test("Заміна книги в кошику", async () => {
        const response = await bookstoreController.replaceBook(userId, token, isbn1, isbn2);
        expect(response.status).toBe(200);
        expect(response.data.books.some(b => b.isbn === isbn2)).toBe(true);
    });

    test("Видалення книги", async () => {
        const response = await bookstoreController.deleteBook(userId, token, isbn2);
        expect([200, 204]).toContain(response.status);
    });
});