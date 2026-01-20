const browserSync = require('browser-sync').create();
const { paths } = require('../config');

const settings = {
    server: { baseDir: paths.dist },
    port: 3000,
    notify: false,
    open: true
};

function startBrowserSync() {
    browserSync.init(settings);
}

// Экспортируем экземпляр для использования в других задачах
module.exports = startBrowserSync;
module.exports.instance = browserSync;
