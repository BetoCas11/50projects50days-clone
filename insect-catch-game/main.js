const $containerOptionsIMG = document.querySelector('main section:nth-of-type(2) div');
const $containerGameCatch = document.querySelector('main section:last-of-type');
const $textScore = $containerGameCatch.querySelector('header p:last-of-type span');
const $containerInsects = $containerGameCatch.children[1];

let scoreGame = 0;
let isMessageActive = false;
let secondsTotals = 0;
const calcTime = (seconds, respectiveTime, {isHours}) => {
    if (isHours) return `${Math.floor(seconds / respectiveTime)}`.padStart(2, 0);
    return `${(Math.floor(seconds / respectiveTime)) % 60}`.padStart(2, 0);
};
const updateTime = (time) => {
    setInterval(() => {
        secondsTotals++;
        const hours = calcTime(secondsTotals, 3600, {isHours: true});
        const minutes = calcTime(secondsTotals, 60, {isHours: false});
        const formatSeconds = `${secondsTotals % 60}`.padStart(2, 0);
        time.textContent = `${hours}:${minutes}:${formatSeconds}`;
    }, 1000);
};

const showMessage = () => {
    if (!isMessageActive) {
        $containerInsects.insertAdjacentHTML('afterbegin', /*html*/`
            <h5>
                <p>Are you annnoyed yet? </p>
                <p>You are playing an impossible game!!</p>
            </h5>
        `);
    };
};

$containerOptionsIMG.addEventListener('click', getDataIMG);
$containerInsects.addEventListener('click', removeandDuplicateInsects);

function getDataIMG(e){
    const containerItem = e.target.closest('figure')
    if (containerItem) {
        const [dataName, imgInsect] = containerItem.children;
        const parentSection = containerItem.closest('section');
        parentSection.classList.add('init-game');
        initGame({insect: imgInsect});
    };
};

function initGame({insect}){
    const [header, containerGame] = $containerGameCatch.children;
    const [containerTime, containerScore] = header.children;

    updateTime(containerTime.children[0]);
    insertInsect(insect);
};

function insertInsect(insectSelected){
    const newInsectIMG = document.createElement('img');
    newInsectIMG.src = insectSelected.src;
    newInsectIMG.style.setProperty('--random-position-top', `${Math.floor(Math.random() * 90)}%`);
    newInsectIMG.style.setProperty('--random-position-left', `${Math.floor(Math.random() * 90)}%`);
    newInsectIMG.style.setProperty('--rotate-insect', `${Math.floor(Math.random() * 360)}deg`);

    setTimeout(() => {
        $containerInsects.insertAdjacentElement('beforeend', newInsectIMG);
    }, 1000);
};

function removeandDuplicateInsects(e){
    if (e.target.closest('img')) {
        const element = e.target;
        element.style.setProperty('--scale-init', `0%`);
        insertInsect(element);
        setTimeout(() => insertInsect(element), 500);
        setTimeout(() => element.remove(), 310);
        scoreGame++;
        $textScore.textContent = scoreGame;
        if (scoreGame > 19) {
            showMessage();
            isMessageActive = true;
        };
    }
};