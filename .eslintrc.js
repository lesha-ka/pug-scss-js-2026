module.exports = {
    env: {
        browser: true,
        es2021: true,
        node: true
    },
    extends: ['eslint:recommended'],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
    },
    globals: {
        process: 'readonly' // Для process.env.* (заменяется Webpack DefinePlugin на этапе сборки)
    },
    ignorePatterns: ['gulp/**/*.js', 'gulpfile.js', 'node_modules/**', 'dist/**'],
    rules: {
        // === ОШИБКИ ===
        'no-undef': 'error',
        'no-unused-vars': 'warn',
        'no-console': 'warn',

        // === СТИЛЬ ===
        semi: ['error', 'always'],
        quotes: ['error', 'single'],
        indent: ['error', 4],
        'comma-dangle': ['error', 'never'],

        // === НОВЫЕ ПРАВИЛА ===
        'no-var': 'error',
        'prefer-const': 'warn',
        eqeqeq: ['error', 'always'],
        'no-trailing-spaces': 'error',
        'comma-spacing': ['error', { before: false, after: true }],
        'key-spacing': ['error', { beforeColon: false, afterColon: true }],
        'object-curly-spacing': ['error', 'always'],
        'array-bracket-spacing': ['error', 'never']
    }
};
