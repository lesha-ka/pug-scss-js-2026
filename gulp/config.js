const env = process.env.NODE_ENV || 'dev'; // dev, test, production

const paths = {
    // Pug
    pug: {
        src: 'src/components/**/*.pug',
        pages: 'src/components/pages/*/*.pug', // Только файлы страниц (index/index.pug), не секции
        dest: 'dist'
    },

    // SCSS
    scss: {
        src: 'src/scss/**/*.scss',
        main: 'src/scss/main.scss',
        dest: 'dist/css'
    },

    // JS
    js: {
        src: 'src/js/**/*.js',
        main: 'src/js/main.js',
        dest: 'dist/js'
    },

    // Images
    images: {
        src: 'src/assets/img/**/*.{jpg,jpeg,png}',
        icons: 'src/assets/img/icons/**/*.svg',
        svg: ['src/assets/img/**/*.svg', '!src/assets/img/icons/**/*.svg'], // Все SVG кроме icons
        dest: 'dist/assets/img'
    },

    // Fonts
    fonts: {
        src: 'src/assets/fonts/**/*',
        dest: 'dist/assets/fonts'
    },

    // Videos
    videos: {
        src: 'src/assets/videos/**/*',
        dest: 'dist/assets/videos'
    },

    // Static
    static: {
        src: 'src/static/**/*',
        dest: 'dist'
    },

    // Dist
    dist: 'dist'
};

module.exports = { paths, env };
