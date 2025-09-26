const API_URL = 'https://api.github.com/users';

const $searchUser = document.querySelector('form');
const $detailsUser = document.querySelector('section.user-info');

$searchUser.addEventListener('submit', (e) => {
    e.preventDefault();
    const [input] = e.target.children;
    const user = input.value.trim();
    user != '' ? getUser(user) : input.value = '';
    input.value = "";
    input.focus();
});

async function getUser(user) {
    try {
        const [resUser, resUserRepo] = await Promise.all([fetch(`${API_URL}/${user}`), fetch(`${API_URL}/${user}/repos?sort=created`)])
        const [dataUser, dataRepo] = await Promise.all([resUser.json(), resUserRepo.json()]);

        if (resUser.status === 404) {
            $detailsUser.setHTMLUnsafe('');
            $detailsUser.style.setProperty('--show-content', 'flex');
            $detailsUser.insertAdjacentHTML('beforeend', /*html */ `<h2 class="not-found">No profile with this username</h2> `);  
            return;
        };
        showProfile({userData: {dataUser, dataRepo}});
    } catch (error) {
        throw new Error('fetching Failed');
    }
}

function showProfile({userData}) {
    $detailsUser.setHTMLUnsafe('');
    $detailsUser.style.setProperty('--show-content', 'flex');
    const {avatar_url, name, login, bio, followers, following, public_repos} = userData.dataUser;
    const repos = userData.dataRepo.slice(0, 5);

    $detailsUser.insertAdjacentHTML('beforeend', /*html*/ `
        <figure><img src=${avatar_url} alt='user ${login}' ></figure>
        <article>
            <h2>${name}</h2>
            <p>${bio || /*html*/`Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem voluptas magnam natus temporibus aliquid.`}</p>
            <div>
                <span>${followers} <strong>Followers</strong></span>
                <span>${following} <strong>Following</strong></span>
                <span>${public_repos} <strong>Repos</strong></span>
            </div>
            <footer>
                <ul>
                    ${repos.map(repo => {
                       return /*html*/`<li><a href=${repo.html_url}>${repo.name}</a></li>`;
                    }).join('')}
                </ul>
            </footer>
        </article>
    `);
};