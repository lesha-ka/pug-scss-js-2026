module.exports = {
    extends: ['stylelint-config-standard-scss'],
    customSyntax: 'postcss-scss', // Для stylelint 14+ требуется явно указывать синтаксис SCSS
    rules: {
        // === ОТСТУПЫ ===
        indentation: 4,

        // === КАВЫЧКИ ===
        'string-quotes': 'single',

        // === ПРАВИЛА ПРОВЕРКИ ===
        'no-duplicate-selectors': true,

        // === ЦВЕТА ===
        'color-hex-case': 'lower',
        'color-named': 'never',
        'value-keyword-case': null,

        // === СЕЛЕКТОРЫ ===
        'selector-class-pattern': null,
        'no-descending-specificity': null,
        'max-nesting-depth': 4,
        'selector-max-class': 5,

        // === ПУСТЫЕ СТРОКИ ===
        'rule-empty-line-before': null,
        'at-rule-empty-line-before': null,

        // === СВОЙСТВА ===
        'declaration-block-no-duplicate-properties': [
            true,
            {
                ignore: ['consecutive-duplicates'] // Разрешаем дублирование для fallback (например, height: 100vh; height: 100dvh;)
            }
        ],
        'declaration-block-trailing-semicolon': 'always',
        'declaration-colon-newline-after': null,
        'declaration-colon-space-after': null,
        'declaration-colon-space-before': 'never',

        // === ЧИСЛА И ЕДИНИЦЫ ===
        'number-leading-zero': 'always',
        'length-zero-no-unit': true,

        // === ФАЙЛЫ ===
        'no-empty-source': true,
        'no-duplicate-at-import-rules': true,

        // === SCSS СПЕЦИФИЧНЫЕ ===
        'scss/at-import-partial-extension': null,
        'scss/at-import-no-partial-leading-underscore': null,
        'scss/at-rule-no-unknown': null,
        // Разрешаем @use, @forward, @include, @mixin и другие SCSS директивы
        'at-rule-no-unknown': [
            true,
            {
                ignoreAtRules: [
                    'use',
                    'forward',
                    'include',
                    'mixin',
                    'content',
                    'function',
                    'return',
                    'if',
                    'else',
                    'each',
                    'for',
                    'while'
                ]
            }
        ],
        // Разрешаем CSS переменные (custom properties)
        'custom-property-pattern': null,
        'property-no-unknown': [
            true,
            {
                ignoreProperties: ['/^--/']
            }
        ]
    }
};
