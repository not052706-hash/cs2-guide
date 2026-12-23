/**
 * @file Страница экономики. Класс EconomyCalculator.
 */

/** @typedef {'win'|'winDied'|'lossBombPlanted'|'loss'|'lossSaved'} RoundResult */

/** Класс калькулятора экономики. */
export class EconomyCalculator {
  constructor(opts) {
    Object.assign(this, opts);
  }

  init() {
    this.btn.addEventListener('click', () => this.calculate());
  }

  calculate() {
    const money = parseInt(this.moneyEl.value) || 0;
    const lastRound = this.lastRoundEl.value;
    let nextMoney = money;
    switch (lastRound) {
      case 'win': nextMoney += 3250; break;
      case 'winDied': nextMoney += 3500; break;
      case 'lossBombPlanted': nextMoney += 800 + 1400; break;
      case 'loss': nextMoney += 1400; break;
      case 'lossSaved': nextMoney += 0; break;
    }
    const recommendation = this.getRecommendation(nextMoney);
    this.resultEl.innerHTML = `<p class="text-lg font-bold text-green-400 mb-2">Будет в следующем раунде: ${nextMoney}$</p><p class="text-md text-green-400">${recommendation}</p>`;
  }

  /** @param {number} nextMoney @returns {string} */
  getRecommendation(nextMoney) {
    if (nextMoney >= 4700) return 'Покупай полный бай (AK/M4 + броня + гранаты)';
    if (nextMoney >= 2500) return 'Форс-бай (SMG/Deagle + броня + 1-2 гранаты)';
    if (nextMoney >= 2000) return 'Частичный бай (Deagle + броня)';
    return 'Сейв (не покупай ничего)';
  }
}

const btn = document.getElementById('calcBtn');
const moneyEl = document.getElementById('money');
const ourScoreEl = document.getElementById('ourScore');
const theirScoreEl = document.getElementById('theirScore');
const lastRoundEl = document.getElementById('lastRoundResult');
const resultEl = document.getElementById('result');

if (btn && moneyEl) {
  new EconomyCalculator({ btn, moneyEl, ourScoreEl, theirScoreEl, lastRoundEl, resultEl }).init();
}
