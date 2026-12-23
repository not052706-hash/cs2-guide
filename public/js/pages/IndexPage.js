/**
 * @file Главная страница. Виджеты: лучший результат реакции, превью экономики.
 */

/** Виджет «Лучший результат реакции» в карточке. */
export class ReactionBestWidget {
  /** @param {HTMLElement} el */
  constructor(el) { this.el = el; }

  init() { this.render(); }

  render() {
    const saved = localStorage.getItem('cs2_reaction_stats');
    if (!saved) { this.el.textContent = '—'; return; }
    try {
      const data = JSON.parse(saved);
      const best = data.bestReaction;
      this.el.textContent = (best && best !== Infinity) ? `${best}ms` : '—';
    } catch (e) {
      console.warn('[ReactionBestWidget]', e);
      this.el.textContent = '—';
    }
  }
}

/** Виджет-превью экономики: select бюджета → прогресс-бар + рекомендация. */
export class EconomyPreview {
  /**
   * @param {{
   *   select: HTMLSelectElement,
   *   fill: HTMLElement,
   *   percent: HTMLElement,
   *   recommendation: HTMLElement
   * }} opts
   */
  constructor(opts) { Object.assign(this, opts); }

  init() {
    this.select.addEventListener('change', (e) => {
      this.update(parseInt(e.target.value, 10));
    });
    this.update(parseInt(this.select.value, 10) || 4500);
  }

  /** @param {number} value */
  update(value) {
    let percent = (value / 5000) * 100;
    if (percent > 100) percent = 100;
    this.fill.style.width = percent + '%';
    this.percent.innerText = Math.round(percent) + '%';
    this.recommendation.innerText = this.getRecommendation(value);
  }

  /** @param {number} value @returns {string} */
  getRecommendation(value) {
    if (value < 1000) return 'Сейв — копи деньги';
    if (value < 2000) return 'Форс-бай (SMG + броня)';
    if (value < 3000) return 'Частичный бай (Deagle + броня)';
    if (value < 4000) return 'Почти полный бай';
    return 'Полный бай (винтовка + броня + гранаты)';
  }
}

// Автозапуск виджетов
const reactionBest = document.getElementById('reactionBest');
if (reactionBest) new ReactionBestWidget(reactionBest).init();

const budgetSelect = document.getElementById('budgetSelect');
const budgetFill = document.getElementById('budgetFill');
const budgetPercent = document.getElementById('budgetPercent');
const ecoRec = document.getElementById('ecoRecommendation');
if (budgetSelect && budgetFill && budgetPercent && ecoRec) {
  new EconomyPreview({
    select: budgetSelect,
    fill: budgetFill,
    percent: budgetPercent,
    recommendation: ecoRec
  }).init();
}
