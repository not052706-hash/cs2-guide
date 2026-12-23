/**
 * @file Страница советов. Загружает категории с /api/tips и рендерит карточки.
 */

/** @type {Record<string, string>} Цвета заголовков по ключу категории. */
const CATEGORY_COLORS = {
  mechanics: '#38bdf8',
  weapons: '#fbbf24',
  nades: '#f97316',
  training: '#5865f2',
  tactics: '#22c55e',
  links: '#a855f7'
};

/**
 * @typedef {Object} TipCategory
 * @property {string} title
 * @property {string[]} items
 */

/** Класс загрузчика советов. */
export class TipsLoader {
  /** @param {HTMLElement} container */
  constructor(container) { this.container = container; }

  /** Загружает данные и рендерит. */
  async load() {
    this.renderLoading();
    try {
      const res = await fetch('/api/tips');
      const tips = await res.json();
      this.render(tips);
    } catch (err) {
      console.error('[TipsLoader]', err);
      this.container.innerHTML = '<p class="text-center text-brand-red col-span-2">Ошибка загрузки советов</p>';
    }
  }

  /** Спиннер загрузки. */
  renderLoading() {
    this.container.innerHTML = '<div class="text-center col-span-2 py-10"><div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-brand-purple border-t-transparent"></div><p class="mt-4 text-gray-400">Загрузка советов...</p></div>';
  }

  /** @param {Record<string, TipCategory>} tips */
  render(tips) {
    this.container.innerHTML = Object.entries(tips).map(([key, cat]) => this.renderCategory(key, cat)).join('');
  }

  /** @param {string} key @param {TipCategory} category */
  renderCategory(key, category) {
    const items = Array.isArray(category.items) ? category.items : (Array.isArray(category) ? category : []);
    const title = category.title || key;
    const color = CATEGORY_COLORS[key] || '#a855f7';
    const itemsHtml = items.map(item =>
      `<div class="p-3 border-b border-gray-700/50 flex items-start gap-3 hover:pl-5 hover:bg-white/5 transition-all"><span class="text-brand-purple text-xl">▹</span><span class="text-gray-200 text-sm">${item}</span></div>`
    ).join('');
    return `<div class="glass-card rounded-2xl overflow-hidden"><div class="bg-gradient-to-r from-brand-purple/20 to-transparent p-4"><h2 class="text-2xl font-bold" style="color: ${color}">${title}</h2></div><div class="p-4 max-h-[500px] overflow-y-auto custom-scroll">${itemsHtml}</div></div>`;
  }
}

const el = document.getElementById('tips-container');
if (el) new TipsLoader(el).load();
