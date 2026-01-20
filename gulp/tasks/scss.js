const { src, dest } = require('gulp');
const path = require('path');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const groupMediaQueries = require('gulp-group-css-media-queries');
const { paths, env } = require('../config');

// Настройки SCSS
const settings = {
    scss: {
        outputStyle: env === 'dev' ? 'expanded' : 'compressed',
        precision: 6,
        sourceComments: env === 'dev',
        includePaths: [path.resolve(__dirname, '../../src')]
    },
    autoprefixer: {
        overrideBrowserslist: ['> 1%', 'last 2 versions', 'not dead']
    },
    cleanCSS: {
        level: env === 'test' || env === 'production' ? 2 : 1,
        compatibility: '*',
        format: {
            breaks: {
                afterComment: false,
                afterRule: false
            }
        }
    },
    sourcemaps: env === 'dev',
    groupMediaQueries: env === 'test' || env === 'production'
};

function compileScss() {
    let stream = src(paths.scss.main);

    // Source maps только в dev
    if (settings.sourcemaps) {
        stream = stream.pipe(sourcemaps.init());
    }

    stream = stream.pipe(sass(settings.scss).on('error', sass.logError)).pipe(autoprefixer(settings.autoprefixer));

    // Группировка медиа-запросов в test и production
    if (settings.groupMediaQueries) {
        stream = stream.pipe(groupMediaQueries());
    }

    stream = stream.pipe(cleanCSS(settings.cleanCSS));

    if (settings.sourcemaps) {
        stream = stream.pipe(sourcemaps.write('.'));
    }

    return stream.pipe(dest(paths.scss.dest));
}

module.exports = compileScss;
