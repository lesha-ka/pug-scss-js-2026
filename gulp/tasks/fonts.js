const { src, dest } = require('gulp');
const { paths } = require('../config');

function copyFonts() {
    return src(paths.fonts.src).pipe(dest(paths.fonts.dest));
}

module.exports = copyFonts;
