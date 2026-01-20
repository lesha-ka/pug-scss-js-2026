const { src, dest } = require('gulp');
const { paths } = require('../config');

function copyStatic() {
    return src(paths.static.src).pipe(dest(paths.static.dest));
}

module.exports = copyStatic;
