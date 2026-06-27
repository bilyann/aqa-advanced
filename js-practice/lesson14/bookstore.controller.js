const axios = require('axios').default;

class BookstoreController {
    constructor() {
        this.baseUrl = "https://bookstore.toolsqa.com";
    }

    async getAllBooks() {
        return await axios.get(`${this.baseUrl}/BookStore/v1/Books`);
    }

    async addBook(userId, token, isbn) {
        return await axios.post(`${this.baseUrl}/BookStore/v1/Books`, {
            "userId": userId,
            "collectionOfIsbns": [{ "isbn": isbn }]
        }, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });
    }

    async replaceBook(userId, token, oldIsbn, newIsbn) {
        return await axios.put(`${this.baseUrl}/BookStore/v1/Books/${oldIsbn}`, {
            "userId": userId,
            "isbn": newIsbn
        }, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });
    }

    async deleteBook(userId, token, isbn) {
        return await axios.delete(`${this.baseUrl}/BookStore/v1/Book`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            data: {
                "isbn": isbn,
                "userId": userId
            }
        });
    }
}

module.exports = new BookstoreController();