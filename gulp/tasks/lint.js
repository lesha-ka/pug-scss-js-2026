const { src, parallel } = require('gulp');
const eslint = require('gulp-eslint-new');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const { glob } = require('glob');
const { paths } = require('../config');

// Линтинг JS
function lintJs() {
    return src(paths.js.src).pipe(eslint()).pipe(eslint.format()).pipe(eslint.format('stylish', process.stderr));
}

// Линтинг SCSS (через exec, как pug-lint)
async function lintScss() {
    try {
        // Находим все SCSS файлы: и в src/scss, и в src/components
        const scssFiles = await glob([paths.scss.src, 'src/components/**/*.scss']);

        if (scssFiles.length === 0) {
            return Promise.resolve();
        }

        // Передаем файлы как отдельные аргументы
        const filesArg = scssFiles.map(file => `"${file}"`).join(' ');
        const result = await execAsync(`npx stylelint ${filesArg} --formatter string`);

        // Выводим результат даже при ошибках
        if (result.stdout) console.log(result.stdout);
        if (result.stderr) console.error(result.stderr);

        return Promise.resolve();
    } catch (error) {
        // Выводим ошибки, но не падаем
        if (error.stdout) console.log(error.stdout);
        if (error.stderr) console.error(error.stderr);
        return Promise.resolve();
    }
}

// Линтинг Pug
async function lintPug() {
    try {
        // pug-lint не поддерживает glob, поэтому находим все файлы
        // glob@10 уже возвращает Promise
        const files = await glob(paths.pug.src);

        if (files.length === 0) {
            return Promise.resolve();
        }

        // Передаем файлы как отдельные аргументы
        const filesArg = files.map(file => `"${file}"`).join(' ');
        const result = await execAsync(`npx pug-lint ${filesArg}`);

        // Выводим результат даже при ошибках
        if (result.stdout) console.log(result.stdout);
        if (result.stderr) console.error(result.stderr);

        return Promise.resolve();
    } catch (error) {
        // Выводим ошибки, но не падаем
        if (error.stdout) console.log(error.stdout);
        if (error.stderr) console.error(error.stderr);
        return Promise.resolve();
    }
}

// Экспорт отдельных тасков
module.exports.lintJs = lintJs;
module.exports.lintScss = lintScss;
module.exports.lintPug = lintPug;

// Параллельный запуск всех линтеров
function lint() {
    return parallel(lintJs, lintScss, lintPug);
}

module.exports = lint;
