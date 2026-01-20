/**
 * Утилиты для блокировки и разблокировки скролла страницы
 * Сохраняет позицию скролла и учитывает ширину scrollbar
 */

let scrollPosition = 0;
let originalScrollBehavior = null;

/**
 * Вычисляет ширину scrollbar
 * @returns {number} - Ширина scrollbar в пикселях
 */
function getScrollbarWidth() {
    const outer = document.createElement('div');
    outer.style.visibility = 'hidden';
    outer.style.overflow = 'scroll';
    outer.style.msOverflowStyle = 'scrollbar';
    document.body.appendChild(outer);

    const inner = document.createElement('div');
    outer.appendChild(inner);

    const scrollbarWidth = outer.offsetWidth - inner.offsetWidth;

    outer.parentNode.removeChild(outer);

    return scrollbarWidth;
}

/**
 * Блокирует скролл страницы
 * Сохраняет текущую позицию скролла и добавляет padding для компенсации scrollbar
 */
export function lockScroll() {
    if (document.body.style.overflow === 'hidden') {
        return; // Уже заблокирован
    }

    scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    // Проверяем, есть ли скролл на странице
    const hasScroll = document.documentElement.scrollHeight > document.documentElement.clientHeight;

    // Вычисляем ширину скроллбара только если есть скролл
    const scrollbarWidth = hasScroll ? getScrollbarWidth() : 0;

    // Сохраняем текущее значение scroll-behavior и отключаем smooth scrolling
    originalScrollBehavior = window.getComputedStyle(document.documentElement).scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';

    // Компенсация ширины scrollbar, чтобы не было сдвига контента
    // Применяем только если есть скролл и скроллбар
    if (hasScroll && scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
}

/**
 * Разблокирует скролл страницы
 * Восстанавливает позицию скролла и убирает все стили
 */
export function unlockScroll() {
    if (document.body.style.overflow !== 'hidden') {
        return; // Уже разблокирован
    }

    // Убираем все стили
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';

    // Восстанавливаем позицию скролла без smooth scrolling
    window.scrollTo({
        top: scrollPosition,
        behavior: 'auto'
    });

    // Восстанавливаем scroll-behavior после небольшой задержки
    setTimeout(() => {
        if (originalScrollBehavior) {
            document.documentElement.style.scrollBehavior = originalScrollBehavior;
            document.body.style.scrollBehavior = originalScrollBehavior;
        } else {
            document.documentElement.style.scrollBehavior = '';
            document.body.style.scrollBehavior = '';
        }
        originalScrollBehavior = null;
    }, 0);
}
