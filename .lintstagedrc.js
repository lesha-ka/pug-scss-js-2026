module.exports = {
    '*.js': ['eslint --fix', 'prettier --write'],
    '*.scss': ['stylelint --fix', 'prettier --write'],
    '*.pug': ['pug-lint']
};
