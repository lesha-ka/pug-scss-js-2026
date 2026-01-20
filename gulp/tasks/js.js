const { src, dest } = require('gulp');
const path = require('path');
const webpack = require('webpack-stream');
const replace = require('gulp-replace');
const { DefinePlugin } = require('webpack');
const { paths, env } = require('../config');
const envConfig = require('../config-env');

// Получаем конфигурацию для текущего окружения
const config = envConfig[env];

// Настройки Webpack
const webpackConfig = {
    mode: env === 'dev' ? 'development' : 'production',
    output: {
        filename: '[name].js'
    },
    resolve: {
        preferRelative: true,
        alias: {
            '@utils': path.resolve(__dirname, '../../src/js/utils')
        }
    },
    plugins: [
        new DefinePlugin({
            'process.env.APP_ENV': JSON.stringify(env),
            'process.env.TESTLINK': JSON.stringify(config.testLink),
            'process.env.DOMAIN': JSON.stringify(config.domain),
            'process.env.API_URL': JSON.stringify(config.apiUrl)
        })
    ],
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            }
        ]
    },
    devtool: env === 'dev' ? 'source-map' : false
};

// Main bundle - обычная версия
function buildMain() {
    return src(paths.js.main)
        .pipe(
            webpack({
                ...webpackConfig,
                mode: 'development',
                entry: { main: './' + paths.js.main },
                output: {
                    filename: '[name].js'
                },
                optimization: {
                    minimize: false
                }
            })
        )
        .pipe(replace('__TESTLINK__', config.testLink))
        .pipe(replace('__DOMAIN__', config.domain))
        .pipe(replace('__API_URL__', config.apiUrl))
        .pipe(dest(paths.js.dest));
}

// Main bundle - минифицированная версия
function buildMainMin() {
    return src(paths.js.main)
        .pipe(
            webpack({
                ...webpackConfig,
                mode: 'production',
                entry: { main: './' + paths.js.main },
                output: {
                    filename: '[name].min.js'
                },
                optimization: {
                    minimize: true
                }
            })
        )
        .pipe(replace('__TESTLINK__', config.testLink))
        .pipe(replace('__DOMAIN__', config.domain))
        .pipe(replace('__API_URL__', config.apiUrl))
        .pipe(dest(paths.js.dest));
}

// Экспорт таска
function buildJs() {
    if (env === 'dev') {
        return buildMain();
    }

    return Promise.all([buildMain(), buildMainMin()]).catch(err => {
        console.error('Error building JS:', err);
        throw err;
    });
}

module.exports = buildJs;
