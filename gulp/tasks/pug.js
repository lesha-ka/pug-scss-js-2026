const { src, dest } = require('gulp');
const pug = require('gulp-pug');
const replace = require('gulp-replace');
const { paths, env } = require('../config');
const envConfig = require('../config-env');
const path = require('path');
const through = require('through2');

const pugSettings = {
    pretty: true
};

const config = envConfig[env];

function compilePug() {
    return src(paths.pug.pages, { base: 'src/components/pages' })
        .pipe(pug(pugSettings))
        .pipe(replace('__TESTLINK__', config.testLink))
        .pipe(replace('__DOMAIN__', config.domain))
        .pipe(replace('__API_URL__', config.apiUrl))
        .pipe(
            through.obj(function (file, enc, cb) {
                if (file.isNull() || file.isStream()) {
                    return cb(null, file);
                }
                const relativePath = file.relative;
                const parts = relativePath.split(path.sep);

                if (parts.length === 2 && parts[0] === parts[1].replace('.html', '')) {
                    file.base = path.dirname(file.path);
                }
                cb(null, file);
            })
        )
        .pipe(dest(paths.pug.dest));
}

module.exports = compilePug;
