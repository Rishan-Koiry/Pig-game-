'use strict';
const score0EL = document.querySelector('#score--0');
const score1EL = document.querySelector('#score--1');
const diceEL = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const score = [0, 0];
let currentScore = 0;
let activePlayer = 0;
const current0EL = document.getElementById('current--0');
const current1EL = document.getElementById('current--1');
score0EL.textContent = 0;
score1EL.textContent = 0;
diceEL.classList.add('hidden');
btnRoll.addEventListener('click', function () {
  // Disable the roll button during animation
  btnRoll.disabled = true;

  // Generate dice value early but don't show it yet
  const dice = Math.trunc(Math.random() * 6) + 1;

  // Start realistic rolling animation
  diceEL.classList.remove('hidden');
  diceEL.classList.add('dice--rolling');

  // During the roll, cycle through different dice faces for visual effect
  let faceCounter = 1;
  const faceInterval = setInterval(() => {
    diceEL.src = `dice-${faceCounter}.png`;
    faceCounter = faceCounter === 6 ? 1 : faceCounter + 1;
  }, 100);

  // After rolling animation, show final result and settle
  setTimeout(() => {
    clearInterval(faceInterval);
    diceEL.classList.remove('dice--rolling');
    diceEL.classList.add('dice--settle');
    diceEL.src = `dice-${dice}.png`;

    // Remove settle animation and re-enable button
    setTimeout(() => {
      diceEL.classList.remove('dice--settle');
      btnRoll.disabled = false;
    }, 600);

    // Game logic
    if (dice !== 1) {
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      document.getElementById(`current--${activePlayer}`).textContent = 0;
      activePlayer = activePlayer === 0 ? 1 : 0;
      currentScore = 0;

      document.querySelector('.player--0').classList.toggle('player--active');
      document.querySelector('.player--1').classList.toggle('player--active');
    }
  }, 1800);
});
btnHold.addEventListener('click', function () {
  score[activePlayer] += currentScore;
  document.getElementById(`score--${activePlayer}`).textContent =
    score[activePlayer];
  if (score[activePlayer] >= 30) {
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');
    diceEL.classList.add('hidden');
    btnHold.disabled = true;
    btnRoll.disabled = true;
  }
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;

  document.querySelector('.player--0').classList.toggle('player--active');
  document.querySelector('.player--1').classList.toggle('player--active');
});
btnNew.addEventListener('click', function () {
  score0EL.textContent = 0;
  score1EL.textContent = 0;
  current0EL.textContent = 0;
  current1EL.textContent = 0;
  diceEL.classList.add('hidden');

  // Remove all dice animation classes
  diceEL.classList.remove('dice--rolling', 'dice--settle');

  btnHold.disabled = false;
  btnRoll.disabled = false;
  document.querySelector('.player--0').classList.remove('player--winner');
  document.querySelector('.player--1').classList.remove('player--winner');
  if (activePlayer === 1) {
    document.querySelector('.player--0').classList.add('player--active');
    document.querySelector('.player--1').classList.remove('player--active');
    activePlayer = 0;
  }
  score[0] = 0;
  score[1] = 0;
  currentScore = 0;
});
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');

function updateWinnerColor() {
  if (score[0] >= 30) {
    player0.style.backgroundColor = '#90ee90'; // lightgreen
    player1.style.backgroundColor = '';
  } else if (score[1] >= 30) {
    player1.style.backgroundColor = '#90ee90';
    player0.style.backgroundColor = '';
  } else {
    player0.style.backgroundColor = '';
    player1.style.backgroundColor = '';
  }
}

btnHold.addEventListener('click', updateWinnerColor);
btnNew.addEventListener('click', updateWinnerColor);
