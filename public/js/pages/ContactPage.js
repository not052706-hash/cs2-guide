/**
 * @file Страница вопросов. Отправляет форму на /api/contact.
 */

/** Класс формы обратной связи. */
export class ContactForm {
  /** @param {HTMLFormElement} form */
  constructor(form) { this.form = form; }

  /** Навешивает обработчик submit. */
  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  /** @param {SubmitEvent} e */
  async handleSubmit(e) {
    e.preventDefault();
    const btn = this.form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Отправка...';
    btn.disabled = true;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          question: document.getElementById('question').value
        })
      });
      const data = await res.json();
      if (data.success) {
        this.showStatus('success', 'Спасибо! Ваш вопрос сохранён.');
        this.form.reset();
        setTimeout(() => this.clearStatus(), 3000);
      } else {
        throw new Error(data.error || 'Unknown error');
      }
    } catch (err) {
      console.error('[ContactForm]', err);
      this.showStatus('error', 'Ошибка. Попробуйте позже.');
    } finally {
      btn.innerText = originalText;
      btn.disabled = false;
    }
  }

  /** @param {'success'|'error'} type @param {string} message */
  showStatus(type, message) {
    const cls = type === 'success' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400';
    const el = document.getElementById('status');
    if (el) el.innerHTML = `<div class="${cls} p-2 rounded mt-2">${message}</div>`;
  }

  clearStatus() {
    const el = document.getElementById('status');
    if (el) el.innerHTML = '';
  }
}

const form = document.getElementById('contactForm');
if (form) new ContactForm(form).init();
