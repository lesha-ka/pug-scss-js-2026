// Конфигурация для разных режимов (используется в Pug и JS)
const envConfig = {
    dev: {
        testLink: 'http://localhost:3000/link',
        domain: 'http://localhost:3000/',
        apiUrl: 'https://api.localhost:3000'
    },
    test: {
        testLink: 'test.com/link',
        domain: 'test.com',
        apiUrl: 'https://api.test.com'
    },
    production: {
        testLink: 'production.com/link',
        domain: 'production.com',
        apiUrl: 'https://api.production.com'
    }
};

module.exports = envConfig;
