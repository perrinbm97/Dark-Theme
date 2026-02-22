//First way to access element
console.log(document.querySelector('#title'));

//Second way to access element, IDs only
console.log(document.getElementById('title'));

//Add onto HTML
document.querySelector('#title').innerHTML += ' Perrin';

//Change CSS
// document.querySelector('#title').style.color = 'red';
// document.querySelector('#title').style.fontSize = '12px';

//Click Listener
function toggleRed () {
    document.querySelector('#title').classList.toggle('redtext');
}

function toggleDark () {
    document.querySelector('body').classList.toggle('dark-theme');
}