const baseCards = [
    { name: 'bullbasaur', img: 'bullbasaur.png' },
    { name: 'charmander', img: 'charmander.png' },
    { name: 'eevee', img: 'eevee.png' },
    { name: 'pikachu', img: 'pikachu.png' },
    { name: 'psyduck', img: 'psyduck.png' },
    { name: 'squirtle', img: 'squirtle.png' }
];

const cardsArray = [
    ...baseCards, 
    ...baseCards
].sort( () => Math.random() - 0.5 );
//console.log(cardsArray.sort( () => Math.random() - 0.5 ));

//модальне вікно
const modal = document.getElementById('rules-modal');
const rulesBtn = document.getElementById('rules-btn');
const closeBtn = document.getElementById('close-btn');

rulesBtn.addEventListener('click', (e)=>{
    modal.classList.remove('hidden');
});

closeBtn.addEventListener('click', (e)=>{
    modal.classList.add('hidden');
});

modal.addEventListener('click', (event)=>{
    console.log(event);

    if (event.target === modal)
        modal.classList.add('hidden');
});

// game logic

const backImg = 'pokeball.jpg';
const winImg = 'pokecoin.jpg';

const grid =  document.querySelector('#grid');
const stepsDisplay = document.querySelector('#steps');
const matchesDispaly = document.querySelector('#matches');

let stepsCount = 0;
let matchesCounter = 0;
let choiseCardElement = [];
let isBoardLocked = false;

function createBoard(){
    cardsArray.forEach((card, index)=>{
        // TODO: виввести таблицю картинок
    });
}

createBoard();