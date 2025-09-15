const $sectionButtons = document.querySelector("section");
const createPathUrl = ({path = 'https://50projects50days.com/projects/sound-board/sounds/', nameAudio, format = 'mp3'}) => {
    return `${path}${nameAudio}.${format}`;
};

let currentAudio = null;

$sectionButtons.addEventListener('click', (e) => {
    if(e.target.closest('button')) {
        const {textContent} = e.target;
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        currentAudio = new Audio(createPathUrl({nameAudio: textContent}));
        currentAudio.play();
    }
})