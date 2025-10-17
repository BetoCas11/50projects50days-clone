const $buttonMenu = document.querySelector('.menu > label > input#rotate-button');
const $contactSupport = document.querySelector('footer > nav > ul');

$buttonMenu.addEventListener('change', () => {
    $contactSupport.classList.toggle('show-Contacts');
});