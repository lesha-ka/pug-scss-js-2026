const { series, parallel } = require('gulp');

// Импорт тасков
const clean = require('./tasks/clean');
const pug = require('./tasks/pug');
const scss = require('./tasks/scss');
const js = require('./tasks/js');
const imagesTask = require('./tasks/images');
const copyOriginalImages = imagesTask.copyOriginalImages;
const createWebPImages = imagesTask.createWebPImages;
const copySvgFiles = imagesTask.copySvgFiles;
const buildSvgSprite = imagesTask.buildSvgSprite;
const fonts = require('./tasks/fonts');
const videos = require('./tasks/videos');
const static = require('./tasks/static');
const watch = require('./tasks/watch');
const browserSync = require('./tasks/browser-sync');
const lint = require('./tasks/lint');

// Экспорт отдельных тасков
exports.clean = clean;
exports.pug = pug;
exports.scss = scss;
exports.js = js;
exports.images = parallel(copyOriginalImages, createWebPImages, copySvgFiles, buildSvgSprite);
exports.fonts = fonts;
exports.videos = videos;
exports.static = static;
exports.lint = lint();

// Команды сборки
exports.build = series(
    clean,
    parallel(pug, scss, js, copyOriginalImages, createWebPImages, copySvgFiles, buildSvgSprite, fonts, videos, static)
);

// Dev с линтингом перед сборкой
exports.dev = series(
    lint(),
    clean,
    parallel(pug, scss, js, copyOriginalImages, createWebPImages, copySvgFiles, buildSvgSprite, fonts, videos, static),
    parallel(watch, browserSync)
);

exports.default = exports.dev;
