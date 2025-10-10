import resultsStaticUsers from "./results.json" with {type: 'json'};
const $containerliveUsers = document.querySelector('main article');
const $containerSearch = $containerliveUsers.querySelector('section:first-of-type');
const $containerResults = $containerliveUsers.querySelector('section:last-of-type');
const $inputFilter = $containerSearch.querySelector('form input[type=search]');
const allUsers = resultsStaticUsers.results;

document.addEventListener('DOMContentLoaded', () => {createUser(allUsers)});
$inputFilter.addEventListener('input', searchUser);

function createUser (users) {
    $containerResults.setHTMLUnsafe('');
    users.map(item => {
        $containerResults.insertAdjacentHTML('beforeend', /*html*/`
            <figure>
                <img src=${item.picture.large} alt=${item.name.title}>
                <figcaption>
                    <h4>${item.name.first} ${item.name.last}</h4>
                    <p>${`${item.location.state}, ${item.location.country}`}</p>
                </figcaption>
            </figure>
        `);
    });
};

function searchUser (e){
    const user = e.target.value.toLowerCase();
    const searchUsers =  allUsers.filter(item => {
        const {name, location} = item;
        return (`${name.first} ${name.last}`.toLocaleLowerCase().includes(user)) || (`${location.state}, ${location.country}`).toLocaleLowerCase().includes(user);
    });
    createUser(searchUsers);
};