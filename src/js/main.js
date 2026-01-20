// Импорт общий для всего проекта функций
import './common/test.js';

// Импорт UI компонентов
import '../components/modules/modules.js';

// Импорт компонентов страниц
import '../components/pages/pages.js';

// Утилиты для экспорта в window (доступны для интеграции с CMS)
import * as mediaQuery from './utils/media-query.js';

window.Utils = {
    ...mediaQuery
};
