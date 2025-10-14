const $containerTODO = document.querySelector('section');
const $formTODO = $containerTODO.querySelector('form');
const $listTODOS = $containerTODO.querySelector('ul');
let templateUI;

document.addEventListener('DOMContentLoaded', () => {
    $listTODOS.setHTMLUnsafe(localStorage.getItem('todov1') ?? '');
});
$formTODO.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.children[0];
    const inputValue = input.value.trim();
    const isEmptyValue = inputValue === '';
    if (!isEmptyValue) {
        addTODO(inputValue);
    }
    input.value = '';
    input.focus();
});
$containerTODO.addEventListener('click', handleClick);
$containerTODO.addEventListener('contextmenu', handleClick);


const updateLocalStorage = () => {
    templateUI = $listTODOS.getHTML();
    localStorage.setItem('todov1', templateUI);
};
const updateItem = ({element, deleteItem}) => {
    if (deleteItem) {
        element.parentElement.remove();
        updateLocalStorage();
        return;
    };
    element.classList.toggle('completed');
    updateLocalStorage();
};

function addTODO(todo){
    $listTODOS.insertAdjacentHTML('beforeend', /*html*/`
        <li>
            <output>${todo}</output>
        </li>
    `);
    updateLocalStorage();
};

function handleClick(e){
    if (e.target.closest('ul li output')) {
        const buttonKey = e.button;
        e.preventDefault();
        const element = e.target;

        buttonKey === 0 ? updateItem({element, deleteItem: false}) : updateItem({element, deleteItem: true});
    };
};
