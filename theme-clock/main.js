const $timeDate = document.querySelector('main time');
const $containerClock = document.querySelector('div.clock');
const [$day, $dateNumber] = [...document.querySelector('p').children];

const getTimeProperty = (property) => {
    return getComputedStyle($containerClock).getPropertyValue(property);
};

window.addEventListener('DOMContentLoaded', (e) => {
    updateTime();
});

function updateTime(){
    const dateMinutes = new Date().toLocaleTimeString().split(':')[1];
    const timePeriod = new Date().toLocaleString().split(':').at(-1).split(' ').at(-1).toLocaleUpperCase();
    const fullDay = String(new Date()).split(' ');
    const getHours = new Date().getHours() % 12 || 12;
    setTimeout(() => {
        $containerClock.style.setProperty('--current-hour', getHours);
        $containerClock.style.setProperty('--current-minute', dateMinutes);
        $containerClock.style.setProperty('--current-second', new Date().getSeconds());
        $timeDate.textContent = `${getTimeProperty('--current-hour')}:${getTimeProperty('--current-minute')} ${timePeriod}`;
        $day.textContent = `${fullDay.at(0)}day, ${fullDay.at(1)} `;
        $dateNumber.textContent = fullDay.at(2);
        updateTime();
    }, 1000);
}