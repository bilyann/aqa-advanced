const axios = require('axios').default;

class AccountController {
    constructor() {
        this.baseUrl = "https://bookstore.toolsqa.com";
    }

    async generateToken(credentials) {
        return await axios.post(`${this.baseUrl}/Account/v1/GenerateToken`, credentials);
    }

    async login(credentials) {
        return await axios.post(`${this.baseUrl}/Account/v1/Login`, credentials);
    }

    async getUserProfile(userId, token) {
        return await axios.get(`${this.baseUrl}/Account/v1/User/${userId}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });
    }
}

module.exports = new AccountController();