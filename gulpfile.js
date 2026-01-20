// Глобальный обработчик необработанных ошибок Promise
// Логируем только критичные ошибки, которые не обработаны в задачах
process.on('unhandledRejection', (reason, promise) => {
    // Игнорируем известные безопасные ошибки от плагинов
    if (reason && reason.message) {
        const safeErrors = [
            'No files found',
            'ENOENT', // File not found (для пустых директорий)
            'ECONNRESET' // Network reset (для асинхронных операций)
        ];

        const isSafeError = safeErrors.some(safe => reason.message.includes(safe));

        if (!isSafeError) {
            console.error('Unhandled Promise Rejection:', reason.message);
            console.error('Stack:', reason.stack);
            // В development режиме выбрасываем ошибку, чтобы увидеть проблему
            if (process.env.NODE_ENV === 'dev') {
                throw reason;
            }
        }
    }
});

module.exports = require('./gulp/index.js');
