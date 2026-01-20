// Конфигурация передается из gulp/config-env.js через Webpack DefinePlugin
// Значения подставляются на этапе сборки
const config = {
    apiUrl: process.env.API_URL,
    baseUrl: process.env.BASE_URL,
    env: process.env.APP_ENV
};

export default config;
