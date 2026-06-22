/* global describe, test, expect */
const axios = require('axios').default;

describe("Домашка з автоматизації API - Повний E2E тест для Bookstore", () => {
    // Мій юзер
    const credentials = {
        userName: "testUserAnna",
        password: "!jGVb2serdtCLut"
    };

    const baseUrl = "https://bookstore.toolsqa.com";
    
    // Змінні для токену та айдішника юзера
    let token = "";
    let userId = "";

    // ISBN книг з каталогу сайту
    const isbn1 = "9781449325862"; // Перша книга (Git)
    const isbn2 = "9781449331818"; // Друга книга (JS)

    // ==========================================
    // 1. POST - Токен
    // ==========================================
    test("1. POST - Отримуємо токен авторизації", async () => {
        const response = await axios.post(`${baseUrl}/Account/v1/GenerateToken`, credentials);
        
        expect(response.status).toBe(200);
        expect(response.data.status).toBe("Success");
        token = response.data.token;
    });

    // ==========================================
    // 2. POST - Логін
    // ==========================================
    test("2. POST - Логінимося і забираємо userId", async () => {
        const response = await axios.post(`${baseUrl}/Account/v1/Login`, credentials);
        
        expect(response.status).toBe(200);
        userId = response.data.userId;
        console.log(`Мій UserID: ${userId}`);
    });

    // ==========================================
    // 3. GET - Профіль
    // ==========================================
    test("3. GET - Перевіряємо дані профілю по userId", async () => {
        const response = await axios.get(`${baseUrl}/Account/v1/User/${userId}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        expect(response.status).toBe(200);
        expect(response.data.username).toBe(credentials.userName);
        expect(Array.isArray(response.data.books)).toBe(true);
    });

    // ==========================================
    // 4. GET - Каталог книг
    // ==========================================
    test("4. GET - Отримуємо повний список книг сайту", async () => {
        const response = await axios.get(`${baseUrl}/BookStore/v1/Books`);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.data.books)).toBe(true);
        expect(response.data.books.length).toBeGreaterThan(0);
    });

    // ==========================================
    // 5. POST - Додаємо книгу
    // ==========================================
    test("5. POST - Додаємо першу книгу в кошик", async () => {
        try {
            const response = await axios.post(`${baseUrl}/BookStore/v1/Books`, {
                "userId": userId,
                "collectionOfIsbns": [{ "isbn": isbn1 }]
            }, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            expect(response.status).toBe(201);
            expect(response.data.books[0].isbn).toBe(isbn1);
        } catch (error) {
            // Якщо книга вже в кошику, сервер вертає 400. Обробляємо це, щоб тест не падав
            expect(error.response.status).toBe(400);
        }
    });

    // ==========================================
    // 6. PUT - Міняємо книгу
    // ==========================================
    test("6. PUT - Замінюємо першу книгу на другу", async () => {
        const response = await axios.put(`${baseUrl}/BookStore/v1/Books/${isbn1}`, {
            "userId": userId,
            "isbn": isbn2
        }, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        expect(response.status).toBe(200);
        expect(response.data.userId).toBe(userId);
        // Перевіряємо, чи з'явилася друга книга
        expect(response.data.books.some(b => b.isbn === isbn2)).toBe(true);
    });

    // ==========================================
    // 7. DELETE - Очищення
    // ==========================================
    test("7. DELETE - Видаляємо другу книгу з профілю", async () => {
        const response = await axios.delete(`${baseUrl}/BookStore/v1/Book`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            data: {
                "isbn": isbn2,
                "userId": userId
            }
        });

        expect([200, 204]).toContain(response.status);
    });
});