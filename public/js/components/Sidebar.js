/**
 * @file Компонент бокового меню.
 * Рендерит навигацию по 10 разделам в [data-sidebar], опционально — статистику (data-stats="true").
 * На каждом заходе обновляет локальную статистику (визиты, серия дней, изученные страницы).
 */

/** @type {{href:string,label:string,icon:string}[]} */
const NAV_ITEMS = [
  { href: '/', label: 'Главная', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-5v-7H9v7H4a2 2 0 0 1-2-2z"/></svg>' },
  { href: '/tips.html', label: 'Советы', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>' },
  { href: '/maps.html', label: 'Карты', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-5v-7H9v7H4a2 2 0 0 1-2-2z"/></svg>' },
  { href: '/grenades.html', label: 'Гранаты', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10M12 2v10l5 5"/></svg>' },
  { href: '/mechanics.html', label: 'Механика', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v4M12 18v4M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2M2 12h4M18 12h4"/><circle cx="12" cy="12" r="3"/></svg>' },
  { href: '/training.html', label: 'Тренировки', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 2 7 2 12 12 17 22 12 22 7 12 2"/><line x1="2" y1="17" x2="2" y2="12"/><line x1="22" y1="17" x2="22" y2="12"/></svg>' },
  { href: '/reaction.html', label: 'Реакция', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>' },
  { href: '/weapons.html', label: 'Оружие', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 7h10v10H7z M3 3h18v18H3z"/></svg>' },
  { href: '/economy.html', label: 'Экономика', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h18M6 6v12M18 6v12M4 21h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"/></svg>' },
  { href: '/contact.html', label: 'Вопросы', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>' }
];

/**
 * Возвращает нормализованный путь текущей страницы. На главной — всегда `/`.
 * @returns {string}
 */
function getCurrentPath() {
  const p = window.location.pathname;
  return (p === '/' || p === '' || p === '/index.html') ? '/' : p;
}

/**
 * Возвращает ключ текущей страницы для `learnedItems`.
 * Например: `/` → `home`, `/tips.html` → `tips`.
 * @returns {string}
 */
function getPageKey() {
  const p = getCurrentPath();
  if (p === '/') return 'home';
  return p.replace(/^\//, '').replace(/\.html$/, '');
}

/** Класс бокового меню. */
export class Sidebar {
  constructor(el, options = {}) {
    this.el = el;
    this.showStats = options.showStats ?? (el.dataset.stats === 'true');
  }

  /** Рендерит сайдбар и обновляет статистику. */
  render() {
    this.updateStats();
    this.el.innerHTML = this.renderLogo() + this.renderNav() + (this.showStats ? this.renderStats() : '');
    if (this.showStats) this.hydrateStats();
  }

  /**
   * Обновляет статистику в localStorage: инкрементит визиты, обновляет серию дней,
   * отмечает текущую страницу как изученную.
   * @returns {{ totalVisits: number, streak: number, learnedItems: Record<string, boolean>, lastVisitDate: string }}
   */
  updateStats() {
    let stats = { totalVisits: 0, streak: 0, learnedItems: {}, lastVisitDate: '' };
    try {
      const saved = localStorage.getItem('cs2_stats');
      if (saved) stats = { ...stats, ...JSON.parse(saved) };
    } catch (e) { console.warn('[Sidebar] updateStats:', e); }

    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    stats.totalVisits = (stats.totalVisits || 0) + 1;

    if (stats.lastVisitDate === today) {
      // уже заходили сегодня — серия не меняется
    } else if (stats.lastVisitDate === yesterday) {
      stats.streak = (stats.streak || 0) + 1;
      stats.lastVisitDate = today;
    } else {
      stats.streak = 1;
      stats.lastVisitDate = today;
    }

    if (!stats.learnedItems) stats.learnedItems = {};
    stats.learnedItems[getPageKey()] = true;

    try {
      localStorage.setItem('cs2_stats', JSON.stringify(stats));
    } catch (e) { console.warn('[Sidebar] saveStats:', e); }

    return stats;
  }

  /** @returns {string} HTML с логотипом. */
  renderLogo() {
    return `<div class="flex items-center gap-2 mb-8 px-2"><div class="w-8 h-8 bg-brand-purple rounded-md flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5"><path d="M4 4h16v16H4z M4 12h16 M12 4v16"/></svg></div><span class="text-white font-semibold text-lg">CS2 PRO GUIDE</span></div>`;
  }

  /** @returns {string} HTML со списком навигации. */
  renderNav() {
    const cur = getCurrentPath();
    const links = NAV_ITEMS.map(item => {
      const active = item.href === cur;
      const cls = active ? 'sidebar-item-active sidebar-item' : 'sidebar-item';
      const labelCls = active ? 'text-white' : 'text-gray-400';
      return `<a href="${item.href}" class="${cls} flex items-center gap-3 px-2 py-2 rounded-md cursor-pointer block">${item.icon}<span class="${labelCls} text-sm">${item.label}</span></a>`;
    }).join('');
    return `<div class="text-xs font-semibold text-gray-500 uppercase mb-3 px-2">РАЗДЕЛЫ</div><div class="space-y-1">${links}</div>`;
  }

  /** @returns {string} HTML блока статистики. */
  renderStats() {
    return `<div class="mt-8 pt-6 border-t border-brand-border"><div class="text-xs font-semibold text-gray-500 uppercase mb-3 px-2">СТАТИСТИКА</div><div class="px-2" id="stats-container"><div class="flex justify-between text-sm"><span class="text-gray-400">Визитов</span><span class="mono text-white" id="totalVisits">0</span></div><div class="flex justify-between text-sm mt-2"><span class="text-gray-400">Серия дней</span><span class="mono text-white" id="streak">0</span></div><div class="flex justify-between text-sm mt-2"><span class="text-gray-400">Изучено</span><span class="mono text-brand-purple" id="learnedCount">0/${NAV_ITEMS.length}</span></div></div></div>`;
  }

  /** Подтягивает значения статистики из localStorage и обновляет DOM. */
  hydrateStats() {
    let stats = { totalVisits: 0, streak: 0, learnedItems: {} };
    try {
      const saved = localStorage.getItem('cs2_stats');
      if (saved) stats = JSON.parse(saved);
    } catch (e) { console.warn('[Sidebar] hydrateStats:', e); }
    const t = this.el.querySelector('#totalVisits');
    const s = this.el.querySelector('#streak');
    const l = this.el.querySelector('#learnedCount');
    if (t) t.textContent = String(stats.totalVisits || 0);
    if (s) s.textContent = String(stats.streak || 0);
    let learned = 0;
    if (stats.learnedItems) for (const k in stats.learnedItems) if (stats.learnedItems[k]) learned++;
    if (l) l.textContent = `${learned}/${NAV_ITEMS.length}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const el = document.querySelector('[data-sidebar]');
  if (el) new Sidebar(el).render();
});
