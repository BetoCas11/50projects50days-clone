const $icon = document.querySelector('.iconSearch');

$icon.addEventListener('click', (e) => {
    e.target.parentElement.previousElementSibling.classList.toggle("show");
});