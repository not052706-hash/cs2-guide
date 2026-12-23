/**
 * @file Страница теста реакции. Класс ReactionTest.
 */

/** @typedef {'idle'|'waiting'|'ready'|'completed'} TestState */

/** Класс теста реакции. */
export class ReactionTest {
  constructor(opts) {
    Object.assign(this, opts);
    /** @type {TestState} */
    this.testState = 'idle';
    this.timeoutId = null;
    this.startTime = 0;
    this.attempt = 1;
    /** @type {number|null} */
    this.bestReaction = null;
    /** @type {(number|string)[]} */
    this.results = [];
  }

  init() {
    this.loadStats();
    this.updateDisplay();
    this.bindEvents();
  }

  bindEvents() {
    this.box.addEventListener('click', () => this.handleClick());
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Spacebar') {
        e.preventDefault();
        if (this.testState !== 'completed') this.handleReaction();
      }
    });
    if (this.resetBtn) this.resetBtn.addEventListener('click', () => this.resetTest());
  }

  loadStats() {
    const saved = localStorage.getItem('cs2_reaction_stats');
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      this.bestReaction = data.bestReaction ?? null;
      this.results = data.results || [];
      this.attempt = data.attempt || 1;
    } catch (e) { console.warn('[ReactionTest]', e); }
  }

  saveStats() {
    localStorage.setItem('cs2_reaction_stats', JSON.stringify({
      bestReaction: this.bestReaction,
      results: this.results,
      attempt: this.attempt
    }));
  }

  updateDisplay() {
    this.bestTimeEl.innerText = (this.bestReaction && this.bestReaction !== Infinity) ? `${this.bestReaction} ms` : '—';
    this.attemptCountEl.innerText = `${this.attempt} / 3`;
    if (this.results.length) {
      this.resultsList.innerHTML = this.results.map((r, i) => {
        if (r === 'false start') {
          return `<span class="px-3 py-1 rounded-full text-sm bg-red-600/30 text-red-400">${i + 1}. Фальшстарт</span>`;
        }
        const cls = r <= 200 ? 'bg-green-600/30 text-green-400' : 'bg-yellow-600/30 text-yellow-400';
        return `<span class="px-3 py-1 rounded-full text-sm ${cls}">${i + 1}. ${r} ms</span>`;
      }).join('');
    } else {
      this.resultsList.innerHTML = '<span class="text-gray-500 text-sm">Пока нет результатов</span>';
    }
  }

  /** @param {'idle'|'waiting'|'ready'|'falseStart'|'completed'} state */
  setBoxState(state) {
    this.box.classList.remove('bg-blue-600', 'bg-brand-green', 'bg-brand-red', 'bg-slate-600');
    const map = {
      idle: 'bg-blue-600',
      waiting: 'bg-blue-600',
      ready: 'bg-brand-green',
      falseStart: 'bg-brand-red',
      completed: 'bg-slate-600'
    };
    this.box.classList.add(map[state] || 'bg-blue-600');
  }

  startWaiting() {
    if (this.testState !== 'idle') return;
    this.testState = 'waiting';
    this.setBoxState('waiting');
    this.statusText.innerText = 'ЖДИ...';
    this.instructionText.innerText = 'Не нажимай! Жди зелёный свет';
    this.box.classList.add('waiting');
    const delay = Math.random() * 4000 + 1000;
    this.timeoutId = setTimeout(() => {
      if (this.testState === 'waiting') {
        this.testState = 'ready';
        this.setBoxState('ready');
        this.statusText.innerText = 'ЖМИ!';
        this.instructionText.innerText = 'БЫСТРО! Нажми пробел или кликни!';
        this.box.classList.remove('waiting');
        this.startTime = performance.now();
      }
    }, delay);
  }

  handleReaction() {
    if (this.testState === 'idle') {
      this.startWaiting();
    } else if (this.testState === 'waiting') {
      if (this.timeoutId) clearTimeout(this.timeoutId);
      this.testState = 'idle';
      this.box.classList.remove('waiting');
      this.setBoxState('falseStart');
      this.statusText.innerText = 'ФАЛЬШСТАРТ!';
      this.instructionText.innerText = 'Ты нажал слишком рано. Начни заново!';
      this.results.push('false start');
      this.saveStats();
      this.updateDisplay();
      setTimeout(() => {
        if (this.testState === 'idle') {
          this.setBoxState('idle');
          this.statusText.innerText = 'ГОТОВ?';
          this.instructionText.innerText = 'Нажми пробел или кликни чтобы начать';
        }
      }, 1000);
    } else if (this.testState === 'ready') {
      const reactionTime = Math.round(performance.now() - this.startTime);
      this.testState = 'idle';
      this.box.classList.remove('waiting');
      this.setBoxState('ready');
      this.statusText.innerText = `✅ ${reactionTime} ms`;
      this.instructionText.innerText = reactionTime <= 200 ? 'Отлично! Про-уровень!' : (reactionTime <= 300 ? 'Хорошо!' : 'Тренируйся больше!');
      this.results.push(reactionTime);
      if (!this.bestReaction || reactionTime < this.bestReaction) this.bestReaction = reactionTime;
      this.lastTimeEl.innerText = `${reactionTime} ms`;
      this.saveStats();
      this.updateDisplay();
      this.attempt++;
      if (this.attempt > 3) {
        this.statusText.innerText = 'ТЕСТ ЗАВЕРШЁН!';
        this.instructionText.innerText = `Лучшее время: ${this.bestReaction ? this.bestReaction + ' ms' : '—'}. Нажми "Сбросить" чтобы пройти заново.`;
        this.setBoxState('completed');
        this.testState = 'completed';
      } else {
        setTimeout(() => {
          if (this.testState === 'idle') {
            this.setBoxState('idle');
            this.statusText.innerText = 'ГОТОВ?';
            this.instructionText.innerText = 'Нажми пробел или кликни чтобы продолжить';
            this.updateDisplay();
          }
        }, 1500);
      }
    }
  }

  handleClick() {
    if (this.testState === 'completed') return;
    this.handleReaction();
  }

  resetTest() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.testState = 'idle';
    this.attempt = 1;
    this.bestReaction = null;
    this.results = [];
    this.saveStats();
    this.updateDisplay();
    this.box.classList.remove('waiting');
    this.setBoxState('idle');
    this.statusText.innerText = 'ГОТОВ?';
    this.instructionText.innerText = 'Нажми пробел или кликни чтобы начать';
    this.lastTimeEl.innerText = '—';
  }
}

const box = document.getElementById('reactionBox');
const statusText = document.getElementById('statusText');
const instructionText = document.getElementById('instructionText');
const bestTimeEl = document.getElementById('bestTime');
const attemptCountEl = document.getElementById('attemptCount');
const lastTimeEl = document.getElementById('lastTime');
const resultsList = document.getElementById('resultsList');
const resetBtn = document.getElementById('resetTestBtn');

if (box) {
  new ReactionTest({ box, statusText, instructionText, bestTimeEl, attemptCountEl, lastTimeEl, resultsList, resetBtn }).init();
}
