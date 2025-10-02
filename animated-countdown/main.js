const $templateHTML = document.querySelector('main').getHTML();
const $mainContainer = document.querySelector('main');

$mainContainer.addEventListener('click', (e) => {
    if (e.target.closest('section button[type=button]')) {
        $mainContainer.setHTMLUnsafe('');
        $mainContainer.setHTMLUnsafe($templateHTML);
    }
});