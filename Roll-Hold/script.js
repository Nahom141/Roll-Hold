'use strict';
const playername = document.getElementById('.name--0')
const playername1 = document.getElementById('.name--1')

const player0EL = document.querySelector('.player--0');
const player1EL = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1EL = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');
const btnroll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');
const helpbtnn = document.querySelector('.btnhelp');
const helpinfo = document.querySelector('.help');
const closeinfoX = document.querySelector('.closeinfo');
const overlay1 = document.querySelector('.overlay');
const switchplayer = function () {
  document.getElementById(`current--${activPlayer}`).textContent = 0;

  activPlayer = activPlayer === 0 ? 1 : 0;
  currentScore = 0;
  player0EL.classList.toggle('player--active');
  player1EL.classList.toggle('player--active');
};
let scores, activPlayer, currentScore, playing;
const init = function () {
  scores = [0, 0];
  activPlayer = 0;
  currentScore = 0;
  playing = true;
  score0El.textContent = 0;
  score1EL.textContent = 0;
  diceEl.classList.add('hidden');
  current0El.textContent = 0;
  current1El.textContent = 0;
  player0EL.classList.add('player--active');
  player1EL.classList.remove('player--active');
  player0EL.classList.remove('player--winner');
  player1EL.classList.remove('player--winner');
 
};
init();
//roll random number
btnroll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;

    //show the dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    //condition
    if (dice !== 1) {
      currentScore += dice;

      document.getElementById(`current--${activPlayer}`).textContent =
        currentScore;
    } else {
      switchplayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    scores[activPlayer] += currentScore;
    document.getElementById(`score--${activPlayer}`).textContent =
      scores[activPlayer];

    if (scores[activPlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activPlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activPlayer}`)
        .classList.remove('player--active');
      diceEl.classList.add('hidden');

    } else {
      switchplayer();
    }
  }
});

btnNew.addEventListener('click', init);

//adding my help menu
helpinfo.classList.add('hidden');
overlay1.classList.add('hidden');

helpbtnn.addEventListener('click', function () {
  helpinfo.classList.remove('hidden');
  overlay1.classList.remove('hidden');
  playing = false;
});

closeinfoX.addEventListener('click', function () {
  helpinfo.classList.add('hidden');
  overlay1.classList.add('hidden');
  playing = true;
});

overlay1.addEventListener('click', function () {
  helpinfo.classList.add('hidden');
  overlay1.classList.add('hidden');
  playing = true;
});
