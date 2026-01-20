const { src, dest } = require('gulp');
const imagemin = require('gulp-imagemin');
const webp = require('gulp-webp');
const svgSprite = require('gulp-svg-sprite');
const { paths, env } = require('../config');

// Создаем вспомогательную функцию для чтения исходников
function getOriginalImages() {
    return src(paths.images.src);
}

// Плагины для оптимизации изображений
const imageminPlugins = [
    require('imagemin-mozjpeg')({ quality: env === 'production' ? 85 : 90, progressive: true }),
    require('imagemin-pngquant')({ quality: [0.6, 0.8] })
];

// Настройки изображений
const settings = {
    webp: {
        quality: 80
    },
    svgSprite: {
        mode: {
            stack: {
                sprite: '../sprite.svg'
            }
        }
    }
};

// Оптимизация и сохранение исходников
function copyOriginalImages() {
    let stream = getOriginalImages();

    // В dev режиме копируем как есть, в других режимах оптимизируем
    if (env !== 'dev') {
        stream = stream.pipe(imagemin(imageminPlugins));
    }

    return stream.pipe(dest(paths.images.dest));
}

// Создание WebP версий из исходников
function createWebPImages() {
    let stream = getOriginalImages();

    // В dev режиме используем исходники, в других - оптимизированные
    if (env !== 'dev') {
        stream = stream.pipe(imagemin(imageminPlugins));
    }

    return stream.pipe(webp(settings.webp)).pipe(dest(paths.images.dest));
}

// Копирование SVG файлов (кроме icons, которые идут в спрайт)
function copySvgFiles() {
    return src(paths.images.svg, { allowEmpty: true }).pipe(dest(paths.images.dest));
}

// SVG спрайт
function buildSvgSprite() {
    const stream = src(paths.images.icons, { allowEmpty: true });

    return stream
        .pipe(svgSprite(settings.svgSprite))
        .on('error', function (err) {
            // Игнорируем ошибки SVG спрайта, если нет файлов
            if (err.message && err.message.includes('No files found')) {
                console.log('No SVG icons found, skipping sprite generation');
                this.emit('end');
                return;
            }
            // Для других ошибок логируем и продолжаем сборку
            console.error('SVG sprite error:', err.message);
            this.emit('end');
        })
        .pipe(dest(paths.images.dest))
        .on('error', function (err) {
            console.error('Error writing SVG sprite:', err.message);
            this.emit('end');
        });
}

// Экспорт отдельных функций
module.exports.copyOriginalImages = copyOriginalImages;
module.exports.createWebPImages = createWebPImages;
module.exports.copySvgFiles = copySvgFiles;
module.exports.buildSvgSprite = buildSvgSprite;

// Экспорт основной функции для обратной совместимости
// (в gulp/index.js используется parallel с отдельными функциями)
module.exports.default = copyOriginalImages;
