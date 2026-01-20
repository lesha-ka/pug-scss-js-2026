const { watch, series, parallel } = require('gulp');
const browserSync = require('./browser-sync').instance;
const { paths } = require('../config');

const pug = require('./pug');
const scss = require('./scss');
const js = require('./js');
const imagesTask = require('./images');
const copyOriginalImages = imagesTask.copyOriginalImages;
const createWebPImages = imagesTask.createWebPImages;
const copySvgFiles = imagesTask.copySvgFiles;
const buildSvgSprite = imagesTask.buildSvgSprite;
const fonts = require('./fonts');
const videos = require('./videos');
const staticFiles = require('./static');

// Функция для перезагрузки браузера
function reload(done) {
    browserSync.reload();
    done();
}

function watchFiles() {
    // Используем series, чтобы reload вызывался ПОСЛЕ завершения задачи
    watch(paths.pug.src, series(pug, reload));

    // SCSS: отслеживаем файлы в src/scss/ и src/components/ (компоненты и UI)
    watch(paths.scss.src, series(scss, reload));
    watch('src/components/**/*.scss', series(scss, reload));

    // JS: отслеживаем файлы в src/js/ и src/components/ (компоненты и UI, которые импортируются через main.js)
    watch(paths.js.src, series(js, reload));
    watch('src/components/**/*.js', series(js, reload));

    // Images
    watch(paths.images.src, series(parallel(copyOriginalImages, createWebPImages), reload));
    watch(paths.images.svg, series(copySvgFiles, reload));
    watch(paths.images.icons, series(buildSvgSprite, reload));

    // Fonts, videos, static
    watch(paths.fonts.src, series(fonts, reload));
    watch(paths.videos.src, series(videos, reload));
    watch(paths.static.src, series(staticFiles, reload));
}

module.exports = watchFiles;
