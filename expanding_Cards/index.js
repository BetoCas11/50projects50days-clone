const $main = document.querySelector('main');
$main.addEventListener('click', activeGrow);

function activeGrow (e) {
    if (e.target.closest('img')) {
        const previusElement = document.querySelector('main > figure.active');
        const {parentElement} = e.target;

        const handleClass = () => {
            previusElement.classList.remove('active');
            parentElement.classList.add('active') ;
        };
        previusElement !== parentElement ? handleClass() : null;
    }   
}
