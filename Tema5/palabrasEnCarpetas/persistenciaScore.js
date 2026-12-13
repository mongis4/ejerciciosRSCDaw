const BEST_SCORE = "bestScore";
const LAST_SCORE = "lastScore";

function cargarBestScore() {
  const score = localStorage.getItem(BEST_SCORE);
  return score ? JSON.parse(score) : 0;
}

function cargarLastScore() {
  const score = localStorage.getItem(LAST_SCORE);
  return score ? JSON.parse(score) : 0;
}

function guardarBestScore(score) {
  localStorage.setItem(BEST_SCORE, JSON.stringify(score));
}

function guardarLastScore(score) {
  localStorage.setItem(LAST_SCORE, JSON.stringify(score));
}

export { cargarBestScore, cargarLastScore, guardarBestScore, guardarLastScore };
