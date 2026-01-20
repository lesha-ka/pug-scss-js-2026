const del = require('del');
const { paths } = require('../config');

function clean() {
    return del(paths.dist);
}

module.exports = clean;
