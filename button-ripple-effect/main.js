const $button = document.querySelector('button');
const $circleElement = document.querySelector('div.circle');

$button.addEventListener('click', (e) => {
    $circleElement.classList.remove('show-circle');
    const {offsetX, offsetY} = e;
    const containerMain = e.target.parentElement;
    containerMain.style.setProperty('--posX', `${ offsetX}px`);
    containerMain.style.setProperty('--posY', `${ offsetY}px`);
    $circleElement.classList.toggle('show-circle');
})