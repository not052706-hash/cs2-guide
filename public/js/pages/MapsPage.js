/**
 * @file Страница карт. Загружает список с /api/maps и рендерит карточки.
 */

/** Класс загрузчика карт. */
export class MapsLoader {
  /** @param {HTMLElement} container */
  constructor(container) { this.container = container; }

  /** Загружает данные и рендерит. */
  async load() {
    try {
      const res = await fetch('/api/maps');
      const maps = await res.json();
      this.render(maps);
    } catch (err) {
      console.error('[MapsLoader]', err);
      this.container.innerHTML = '<p class="text-center text-brand-red col-span-3">Ошибка загрузки</p>';
    }
  }

  /** @param {Array<{name:string,tips:string,smokes:string,training:string}>} maps */
  render(maps) {
    this.container.innerHTML = '';
    maps.forEach(map => this.container.appendChild(this.createCard(map)));
  }

  /** @param {Object} map */
  createCard(map) {
    const card = document.createElement('div');
    card.className = 'glass-card rounded-2xl overflow-hidden cursor-pointer group';
    card.addEventListener('click', () => this.showDetails(map));
    card.innerHTML = `
      <div class="p-5">
        <div class="flex justify-between items-start mb-3">
          <h3 class="text-2xl font-bold text-brand-purple group-hover:text-brand-purple-light transition">${map.name}</h3>
          <span class="bg-brand-purple/20 text-brand-purple px-2 py-1 rounded text-xs">Гранаты</span>
        </div>
        <p class="text-gray-300 mb-3 text-sm">${map.tips}</p>
        <div class="border-t border-gray-700 pt-3 mt-2">
          <p class="text-xs text-gray-400"><span class="text-brand-purple">💨 Дымы:</span> ${map.smokes}</p>
          <p class="text-xs text-gray-400 mt-1"><span class="text-brand-purple">🎯 Тренировка:</span> ${map.training}</p>
        </div>
        <div class="mt-3 flex gap-2">
          <span class="bg-brand-purple/20 text-brand-purple px-2 py-0.5 rounded text-xs">Линейки</span>
          <span class="bg-brand-purple/20 text-brand-purple px-2 py-0.5 rounded text-xs">Преайм</span>
        </div>
      </div>
      <div class="bg-gradient-to-r from-brand-purple/20 to-transparent p-2 text-center text-sm text-gray-400 group-hover:text-brand-purple transition">Нажми для деталей</div>`;
    return card;
  }

  /** @param {Object} map */
  showDetails(map) {
    alert(`🎯 ${map.name}\n\n💨 Дымы: ${map.smokes}\n\n🎯 Тренировка: ${map.training}\n\n📌 Совет: ${map.tips}`);
  }
}

const el = document.getElementById('maps-container');
if (el) new MapsLoader(el).load();
