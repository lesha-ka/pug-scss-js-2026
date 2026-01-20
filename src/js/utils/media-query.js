/**
 * Утилита для работы с медиазапросами
 */

const DESKTOP_BREAKPOINT = 1248; // Соответствует @mixin desktop

/**
 * Проверяет, является ли текущий экран десктопом
 * @returns {boolean}
 */
export function isDesktop() {
    return window.innerWidth >= DESKTOP_BREAKPOINT;
}

/**
 * Подписывается на изменения размера окна
 * @param {Function} callback - Функция, вызываемая при изменении размера
 * @returns {Function} Функция для отписки
 */
export function onResize(callback) {
    let ticking = false;

    function update() {
        callback();
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }

    window.addEventListener('resize', requestTick);

    // Вызываем сразу для начального состояния
    callback();

    // Возвращаем функцию для отписки
    return () => {
        window.removeEventListener('resize', requestTick);
    };
}

/**
 * Подписывается на изменения медиазапроса
 * @param {Function} callback - Функция, вызываемая при изменении (принимает boolean - isDesktop)
 * @returns {Function} Функция для отписки
 */
export function onDesktopChange(callback) {
    let wasDesktop = isDesktop();

    return onResize(() => {
        const nowDesktop = isDesktop();
        if (wasDesktop !== nowDesktop) {
            wasDesktop = nowDesktop;
            callback(nowDesktop);
        }
    });
}
