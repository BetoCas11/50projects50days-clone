const URLAPI = "https://api.themoviedb.org/3/";
const BASEIMG = 'https://image.tmdb.org/t/p/w500';

const $moviesContainer = 'section.movies';
const $searchMovie = document.querySelector('form');
const paragraphDefault = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus deserunt, hic, illum sint aut, culpa explicabo aliquid eos in facilis expedita obcaecati incidunt commodi magni est amet reiciendis minus tempore!Adipisci mollitia nulla blanditiis corrupti cum harum, expedita et eveniet dolorem quaerat sequi sit unde eligendi suscipit molestias culpa necessitatibus ratione ad similique! Sequi quia quis doloremque quam corrupti dicta?Inventore iusto maiores libero, non numquam sed quisquam necessitatibus dolore amet deserunt cum est maxime vel facere sunt. Qui a tempora illo odit ipsa quibusdam sint asperiores modi possimus doloremque.Enim debitis quo tempore, similique magni consectetur deserunt laudantium nihil saepe est possimus, exercitationem cumque quibusdam aut repellendus pariatur eveniet mollitia architecto doloribus nobis veniam, tenetur assumenda accusantium dolores. Ipsa.Maiores vel quam rerum reiciendis, nisi officiis provident voluptatum itaque blanditiis dignissimos iure quo, natus corporis perspiciatis, commodi cumque minus. Inventore, optio culpa odit aspernatur aliquam quae in debitis exercitationem.Neque nemo minima dolorem voluptatibus, dolor suscipit quasi beatae laborum voluptatum recusandae a. Est quaerat labore fugiat dolor autem reiciendis ducimus nisi minus eligendi, molestias error sequi ab maiores incidunt?Itaque, recusandae fugiat? Porro accusamus consectetur voluptatibus et mollitia autem recusandae at, nihil natus quod ea velit nemo asperiores. Repellendus ipsam officiis facere debitis dignissimos quae quibusdam dolore voluptatum inventore!Ab rem eveniet autem ea recusandae ex possimus optio, maxime assumenda dolorum, atque minus odit? Neque culpa et soluta quos, placeat quia. Nisi, recusandae quam porro similique officiis temporibus est!Ea eligendi expedita ducimus quidem iure odio magni blanditiis dolore unde, accusantium veritatis autem nisi ratione perferendis ab doloribus aperiam sapiente labore praesentium hic quos harum, rerum voluptatem. Iste, quod.Minus numquam deleniti eaque ea temporibus nobis vitae incidunt vero id, libero, tenetur ab molestias expedita corrupti provident. Voluptate, enim. Libero a facere, quibusdam repellat officiis consequuntur quasi maxime voluptatum.";

const averageStyle = (vote) => {
    switch (true) {
        case vote >= 0 && vote <= 4:
            return 'bad'
        case vote > 4 && vote <= 8:
            return 'medium'
        default:
            return 'great'
    };
};

$searchMovie.addEventListener('submit', (e) => {
    e.preventDefault();
    const [input] = e.target.children;
    input.value.trim() ? getAPIData('movie', $moviesContainer, {search: true, value: input.value}) : input.value = "";
    input.value = ""
    input.focus();
} );

async function getAPIData(watch, maininfo, {search, value}){
    try{
        const containerInfo = document.querySelector(maininfo);
        const res = !search ?  await fetch(`${URLAPI}trending/${watch}/day?api_key=3fd2be6f0c70a2a598f084ddfb75487c&language=es-MX`) : await fetch(`${URLAPI}search/${watch}?query=${value}&include_adult=false&api_key=3fd2be6f0c70a2a598f084ddfb75487c&language=es-MX&page=1`);
        const data = await res.json();
        const movies = data?.results;
        
        containerInfo.innerHTML = '';

        movies.map(item => {
            containerInfo.insertAdjacentHTML('beforeend', /*html */`
                <figure>
                    <img src=${`${BASEIMG}${item.poster_path}`} alt=${item.title}>
                    <header>
                        <h3>${item.title}</h3>
                        <span><strong class=${averageStyle(Number(item.vote_average))}>${item.vote_average}</strong></span>
                    </header>
                    <figcaption>
                        <h3>Overview</h3>
                        <p>${item.overview || paragraphDefault}</p>
                    </figcaption>
                </figure>
            `)
        })
    }
    catch (e){
        throw new Error('Error for fetching Data: ' + e );
    }

};

getAPIData("movie", $moviesContainer, {search: false});