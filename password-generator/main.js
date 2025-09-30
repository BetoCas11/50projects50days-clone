const $formCustomPassword = document.querySelector('form');
const $resultPassword = document.querySelector('output');
const $copyPassword = document.querySelector('div button[type=button] i');
const $lengthString = document.querySelector('input[type=number]');
const characterPassword = {
    letters:  ['a', 'b', 'c', 'd', 'e', 'f', 'g','h', 'i', 'j', 'k', 'l', 'm', 'n','o', 'p', 'q', 'r', 's', 't', 'u','v', 'w', 'x', 'y', 'z'],
    numbers: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    symbols: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '{', '}', '[', ']', '=', '<', '>', '/', ',', '.']
};
const getRandom = (prop) => {
    return Math.floor(Math.random() * (characterPassword[prop]).length);
};


let passwordstring = '';
let limitUser = 20;

$formCustomPassword.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = new FormData(e.target);
    passwordstring = '';
    const fieldsItem = Object.fromEntries(fields);
    limitUser = Number(fieldsItem.lengthPassword);
    generatePassword(fieldsItem);
});

$copyPassword.addEventListener('click', (e) => {
    navigator.clipboard.writeText(passwordstring).then(() => alert('Password copied to clipboard!')).catch((e) => {throw new Error('Error to copied: ' + e)});
});

function generatePassword(fields){
    const options = Object.keys(fields);
    const userSettings = options.filter(item => item.includes('include'));
    const allOptions = {
        includeUppercase: characterPassword.letters[getRandom('letters')].toUpperCase(),
        includeLowercase: characterPassword.letters[getRandom('letters')],
        includeNumbers: characterPassword.numbers[getRandom('numbers')],
        includeSymbols: characterPassword.symbols[getRandom('symbols')],
    };

    if (options.length <= 1) return;
    
    userSettings.map(item => {
        passwordstring += allOptions[item];
    });

    if (passwordstring.length < limitUser) {
        generatePassword(fields);
    };

    passwordstring  = passwordstring.slice(0, limitUser);
    $resultPassword.textContent = passwordstring;
};

