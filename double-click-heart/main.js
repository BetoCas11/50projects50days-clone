const $containerImg = document.querySelector('main figure');
const $resultCount = document.querySelector('header small span');
const svgHearth = /*html*/ `
    <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
        <path d="M 35 9.68 C 49 -2.43, 70 22.37, 35 64.84 C 0 22.37, 21 -2.43, 35 9.68 Z" fill="red"></path>
    </svg>
`;
let isEnabledInsert = false;
let incrementCount = 0;

$containerImg.addEventListener('click', (e) => {


    if (isEnabledInsert) {
        incrementCount++;
        const {offsetX, offsetY} = e;
        $containerImg.insertAdjacentHTML('beforeend', svgHearth);
        $containerImg.style.setProperty('--currentPositionX', `${offsetX}px`);
        $containerImg.style.setProperty('--currentPositionY', `${offsetY}px`);
        $resultCount.textContent = incrementCount;
        setTimeout(() => {
            $containerImg.querySelector('svg').remove();
        }, 500);

        isEnabledInsert = false;
        return;
    };

    isEnabledInsert = true;
});