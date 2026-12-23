/**
 * @file Страница гранат. Класс NadeGallery — база раскидок, фильтр, модалка.
 */

/** @typedef {{src: string, label: string}} NadeScreenshot */
/** @typedef {{map: string, name: string, screenshots: NadeScreenshot[]}} Nade */

/** @type {Nade[]} */
const NADES_DATABASE = [
  { map: "mirage", name: "Дым на Window", screenshots: [ { src: "/images/mirage/window-smoke-1.jpg", label: "Спавн 1" }, { src: "/images/mirage/window-smoke-2.jpg", label: "Спавн 2" }, { src: "/images/mirage/window-smoke-3.jpg", label: "Спавн 3" }, { src: "/images/mirage/window-smoke-4.jpg", label: "Спавн 4" }, { src: "/images/mirage/window-smoke-5.jpg", label: "Спавн 5" } ] },
  { map: "mirage", name: "Дым на CT", screenshots: [ { src: "/images/mirage/ct-smoke.jpg", label: "Стандарт" } ] },
  { map: "mirage", name: "Дым на Jungle", screenshots: [ { src: "/images/mirage/jungle-smoke.jpg", label: "Из аппартаментов" } ] },
  { map: "inferno", name: "Молотов на тройку (с Banana)", screenshots: [ { src: "/images/inferno/molo-troyka.jpg", label: "Как кидать" }, { src: "/images/inferno/molo-troyka1.jpg", label: "Результат" } ] },
  { map: "inferno", name: "Дым на CT (с Banana)", screenshots: [ { src: "/images/inferno/smoke-ct-banana.jpg", label: "Как кидать" }, { src: "/images/inferno/smoke-ct-banana1.jpg", label: "Результат" } ] },
  { map: "inferno", name: "Дым на гробы (с тачки)", screenshots: [ { src: "/images/inferno/smoke-groby-tachka.jpg", label: "Как кидать" }, { src: "/images/inferno/smoke-groby-tachka1.jpg", label: "Результат" } ] },
  { map: "inferno", name: "Молотов в яму (с апсов)", screenshots: [ { src: "/images/inferno/molo-yama-aps.jpg", label: "Как кидать" } ] },
  { map: "dust2", name: "Дым на Xbox (со спавна T)", screenshots: [ { src: "/images/dust2/xbox-smoke.jpg", label: "Как целиться" }, { src: "/images/dust2/xbox-smoke1.jpg", label: "Результат" } ] },
  { map: "dust2", name: "Дым на Mid Doors (со спавна T)", screenshots: [ { src: "/images/dust2/mid-smoke.jpg", label: "Как целиться" }, { src: "/images/dust2/mid-smoke1.jpg", label: "Результат" } ] },
  { map: "dust2", name: "Дым в окно B (с верхней тёмки)", screenshots: [ { src: "/images/dust2/b-window-smoke.jpg", label: "Как целиться" }, { src: "/images/dust2/b-window-smoke1.jpg", label: "Результат" } ] },
  { map: "dust2", name: "Молотов на тачку (с бочки)", screenshots: [ { src: "/images/dust2/car-molly.jpg", label: "Как целиться" } ] }
];

/** Класс галереи гранат. */
export class NadeGallery {
  /**
   * @param {{
   *   container: HTMLElement,
   *   modal: HTMLElement,
   *   modalImg: HTMLImageElement,
   *   filterButtons: NodeListOf<HTMLElement> | HTMLElement[],
   *   data: Nade[]
   * }} opts
   */
  constructor({ container, modal, modalImg, filterButtons, data }) {
    this.container = container;
    this.modal = modal;
    this.modalImg = modalImg;
    this.filterButtons = Array.from(filterButtons);
    this.data = data;
    this.currentFilter = 'all';
  }

  /** Инициализация: обработчики + первая отрисовка. */
  init() {
    this.bindFilters();
    this.bindModal();
    this.bindEscape();
    this.render();
  }

  /** Навешивает клики на кнопки фильтра. */
  bindFilters() {
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentFilter = btn.dataset.filter;
        this.updateActiveFilter(btn);
        this.render();
      });
    });
  }

  /** @param {HTMLElement} activeBtn */
  updateActiveFilter(activeBtn) {
    this.filterButtons.forEach(btn => {
      btn.classList.remove('bg-brand-purple', 'bg-gray-700');
      btn.classList.add(btn === activeBtn ? 'bg-brand-purple' : 'bg-gray-700');
    });
  }

  bindModal() {
    this.modal.addEventListener('click', () => this.closeModal());
  }

  bindEscape() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  /** @param {string} src */
  openModal(src) {
    this.modalImg.src = src;
    this.modal.classList.remove('hidden');
    this.modal.classList.add('flex');
  }

  closeModal() {
    this.modal.classList.add('hidden');
    this.modal.classList.remove('flex');
  }

  render() {
    const filtered = this.currentFilter === 'all'
      ? this.data
      : this.data.filter(n => n.map === this.currentFilter);
    if (!filtered.length) {
      this.container.innerHTML = '<div class="col-span-3 text-center text-gray-400">Нет гайдов</div>';
      return;
    }
    this.container.innerHTML = filtered.map(nade => this.renderCard(nade)).join('');
    this.container.querySelectorAll('[data-open-modal]').forEach(el => {
      el.addEventListener('click', () => this.openModal(el.dataset.openModal));
    });
  }

  /** @param {Nade} nade */
  renderCard(nade) {
    let screenshotsHtml = '';
    if (nade.screenshots.length === 1) {
      screenshotsHtml = `<div class="relative h-56 cursor-pointer overflow-hidden group" data-open-modal="${nade.screenshots[0].src}"><img src="${nade.screenshots[0].src}" onerror="this.src='https://via.placeholder.com/400x300/1a2a3a/4ade80?text=Скриншот+не+найден'" class="w-full h-full object-cover group-hover:scale-110 transition"><div class="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"><span class="bg-brand-purple px-3 py-1 rounded-full text-sm">Увеличить</span></div></div>`;
    } else {
      screenshotsHtml = `<div class="p-3 bg-gray-900/50"><p class="text-xs text-gray-400 mb-2">Выбери скриншот:</p><div class="flex gap-2 overflow-x-auto pb-2 spawn-selector">${nade.screenshots.map(ss => `<div class="flex-shrink-0 w-28 cursor-pointer group" data-open-modal="${ss.src}"><img src="${ss.src}" onerror="this.src='https://via.placeholder.com/112x80/1a2a3a/4ade80?text=нет'" class="w-28 h-20 object-cover rounded-lg group-hover:ring-2 group-hover:ring-brand-purple"><p class="text-xs text-gray-400 mt-1 text-center">${ss.label}</p></div>`).join('')}</div></div>`;
    }
    return `<div class="glass-card rounded-2xl overflow-hidden">${screenshotsHtml}<div class="p-4 text-center"><h3 class="text-lg font-bold text-brand-orange">${nade.name}</h3></div></div>`;
  }
}

const container = document.getElementById('nades-container');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const filterButtons = document.querySelectorAll('.filter-btn');

if (container && modal && modalImg) {
  new NadeGallery({ container, modal, modalImg, filterButtons, data: NADES_DATABASE }).init();
}
