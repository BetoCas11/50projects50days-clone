const $containerIMG = document.querySelector('main');
const limitIMG = 15;
let listURLIMG = [];

document.addEventListener('DOMContentLoaded', insertIMG);

const createURL = () => {
    for (let i = 0; i < limitIMG; i++) {
        const randomID =  Math.floor(Math.random() * 1000);
        const baseURL = `https://picsum.photos/seed/${randomID}/300/300`;
        listURLIMG.push(baseURL);
    };
};

function insertIMG() {
    createURL();
    listURLIMG.forEach(item => {
        $containerIMG.insertAdjacentHTML('beforeend', /*html*/`
            <figure><img src=${item} alt='photo-random'></figure>
        `);
    });
};
