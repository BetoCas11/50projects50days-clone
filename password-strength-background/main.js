const $inputChangeSize = document.querySelector('form fieldset input[type=password]');
const $sectionBackground = document.querySelector('main section');
let initEffect = Number(getComputedStyle($sectionBackground).getPropertyValue('--blur-effect').slice(0,2));

$inputChangeSize.addEventListener('input', (e) => {
    const {value} = e.target;
    if (value.length <= 10) return $sectionBackground.style.setProperty('--blur-effect', `${initEffect - (value.length * 2)}px`);
});