const $itemdraggable = document.querySelector('li > div.container-drag');
let $containersAvailable = [...document.querySelectorAll('li')];

const handleClass = (e, modifiedClass) => modifiedClass === 'add' ? e.target.classList.add('selected') : e.target.classList.remove('selected');

$itemdraggable.addEventListener('dragstart', (e) => {
    //transfer data
    e.dataTransfer.setData('text/plain', $itemdraggable.id);
});

$containersAvailable.forEach(item => {
    item.addEventListener('dragenter', (e) => {
        handleClass(e, 'add');
    });
    item.addEventListener('dragleave', (e) => handleClass(e, 'remove'));
    item.addEventListener('dragover', (e) => e.preventDefault());
    item.addEventListener('drop', (e) => {
        handleClass(e, 'remove');
        const id = e.dataTransfer.getData("text/plain");
        const itemcontainer = $itemdraggable;
        item.insertAdjacentElement('beforeend' ,itemcontainer);
    } );

});