const listmessages = ['Message One','Message Two', 'Message Three', 'Message Four'];
const listClassName = ['warning', 'normal', 'completed'];
const $buttonNotification = document.querySelector('button[type=button]');
const $containerNotification = document.querySelector('section');

$buttonNotification.addEventListener('click', (e) => {
    const randomValueIndex = (arr) => Math.floor(Math.random() * arr.length);
    const randomMessageValue = listmessages[randomValueIndex(listmessages)];
    const randomClassList = listClassName[randomValueIndex(listClassName)];

    $containerNotification.insertAdjacentHTML('beforeend', /*html*/`
        <output class=${randomClassList}>${randomMessageValue}</output>
    `);

    setTimeout(() => {
        document.querySelector('output').remove();
    }, 3000);
})