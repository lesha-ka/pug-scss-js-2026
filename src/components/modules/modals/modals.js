import { lockScroll, unlockScroll } from '../../../js/utils/scroll-lock.js';

function openModal(elem) {
    const modals = document.querySelectorAll('.js-modal');
    modals.forEach(modal => {
        modal.classList.add('hide');
        unlockScroll();
    });
    const modalId = elem.getAttribute('data-modal');
    const modal = document.querySelector(`#${modalId}`);
    if (modal) {
        modal.classList.remove('hide');
        modal.classList.add('block');
        lockScroll();
    }
}

function closeModal(elem) {
    const modal = elem.closest('.js-modal');
    if (!modal) return;

    modal.classList.add('decrease');
    setTimeout(() => {
        modal.classList.remove('block');
        modal.classList.add('hide');
        modal.classList.remove('decrease');
        unlockScroll();
    }, 350);
}

function handleModalActions(event) {
    function checkParentsForModal(targetElement) {
        if (targetElement.classList.contains('js-modalOpen')) {
            openModal(targetElement);
            return true;
        } else if (targetElement.parentNode !== document.body && targetElement.parentNode) {
            return checkParentsForModal(targetElement.parentNode);
        } else {
            return false;
        }
    }

    if (event.target.classList.contains('js-modalOpen')) {
        openModal(event.target);
    } else if (event.target.classList.contains('js-modalClose')) {
        closeModal(event.target);
    } else {
        checkParentsForModal(event.target);
    }
}

document.addEventListener('click', handleModalActions);

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
        const modals = document.querySelectorAll('.js-modal');
        modals.forEach(modal => {
            if (modal.classList.contains('block')) {
                modal.classList.add('decrease');
                setTimeout(() => {
                    modal.classList.remove('block');
                    modal.classList.add('hide');
                    modal.classList.remove('decrease');
                    unlockScroll();
                }, 350);
            }
        });
    }
});

document.addEventListener('click', function (event) {
    const activeModal = document.querySelector('.js-modal.block');
    if (activeModal && event.target.classList.contains('js-modal')) {
        activeModal.classList.add('decrease');
        setTimeout(() => {
            activeModal.classList.remove('block');
            activeModal.classList.add('hide');
            activeModal.classList.remove('decrease');
            unlockScroll();
        }, 350);
    }
});
