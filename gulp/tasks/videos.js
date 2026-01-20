const { src, dest } = require('gulp');
const { paths } = require('../config');

function copyVideos() {
    return src(paths.videos.src).pipe(dest(paths.videos.dest));
}

module.exports = copyVideos;
