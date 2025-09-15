const $sectionEvent = document.querySelector('section');

window.addEventListener('keydown', (e) => {
    const {key, keyCode, code} = e
    $sectionEvent.innerHTML = "";
    $sectionEvent.insertAdjacentHTML('beforeend', /*html*/`
        <ul>
            <li>
                <small>event.key</small>
                <output>${key}</output>
            </li>
            <li>
                <small>event.keyCode</small>
                <output>${keyCode}</output>
            </li>
            <li>
                <small>event.code</small>
                <output>${code}</output>
            </li>
        </ul>        
    `)
})