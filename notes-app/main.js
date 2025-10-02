const $buttonAdd = document.querySelector('header button');
const $mainContainer = document.querySelector('main');
let textPreview = '';

$buttonAdd.addEventListener('click', addNote);
$mainContainer.addEventListener('click', modifiedNote);

window.document.addEventListener('DOMContentLoaded', () => {
    $mainContainer.insertAdjacentHTML('beforeend', localStorage.getItem('previousNotes') ?? '');
});

function addNote (e){
    $mainContainer.insertAdjacentHTML('beforeend', /*html*/ `
    <article>
        <header>
            <button type="button">
                <i class="fas fa-edit"></i>
            </button>
            <button type="button">
                <i class="fas fa-trash-alt"></i>
            </button>
        </header>
        <textarea readonly></textarea>
    </article>
    `);
};

function modifiedNote(e) {
    if (e.target.closest('header button[type=button] i')) {
        const icon = e.target;
        const $parentElement = icon.closest('article');
        const $currentText = $parentElement.querySelector('textarea');

        const elementModeEdit = () => {
            $parentElement.classList.toggle('mode-edit');
            $currentText.focus();
            $currentText.readOnly = !$currentText.readOnly;
            
            if ($currentText.value != '') {
                textPreview = $currentText.value;
                $currentText.setHTMLUnsafe('');
                $currentText.insertAdjacentText('beforeend', textPreview);
                localStorage.setItem('previousNotes', $mainContainer.getHTML());
            };            
        };
        const deleteItem = () => {
            $parentElement.remove();
            localStorage.setItem('previousNotes', $mainContainer.getHTML());
        }
        icon.classList.contains('fa-edit') ? elementModeEdit() : deleteItem();
    }
};