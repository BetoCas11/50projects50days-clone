const $mainContainer = document.querySelector('main');
const maxRequest = 150;
const allRequest = [];
const dataPokemon = [];

document.addEventListener('DOMContentLoaded', async() => {
    for (let i = 1; i < (maxRequest + 1); i++) {
        allRequest.push(`https://pokeapi.co/api/v2/pokemon/${i}`);
    };
    getPokemon().then(res => printCard());
});

function getPokemon() {
   return Promise.allSettled(allRequest.map(pokemon => {
       return fetch(pokemon).then(res => res.json()).then(data => dataPokemon.push({name: data.forms[0].name, type: data.types[0].type.name})).catch(e => {throw new Error('Errorn in : '+ e)});
    }));
};

 function printCard (){
        dataPokemon.map((item, index) => {
            const curretnElement = index + 1;
            $mainContainer.insertAdjacentHTML('beforeend', /*html*/`
                <figure class=${item.type}>
                    <img src=${`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${curretnElement}.png`} alt="">
                    <figcaption>
                        <span> # ${`${curretnElement}`.padStart(3, 0)}</span>
                        <h2>${item.name}</h2>
                        <p>Type: <small>${item.type}</small></p>
                    </figcaption>
                </figure>
            `);
        });
};