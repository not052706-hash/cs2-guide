/**
 * @file Простейшая JSON-БД для хранения обращений пользователей.
 * Хранит сообщения в файле `backend/data/messages.json`.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'messages.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
}

/**
 * @typedef {Object} Message
 * @property {number} id           Уникальный идентификатор (timestamp).
 * @property {string} name         Имя отправителя.
 * @property {string|null} email   Email отправителя или null.
 * @property {string} question     Текст вопроса.
 * @property {string} created_at   ISO-дата создания.
 */

const db = {
  /**
   * Возвращает все сохранённые сообщения.
   * @returns {Message[]} Массив сообщений из JSON-файла.
   */
  getAll: () => {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  },

  /**
   * Добавляет новое сообщение в БД.
   * @param {{name: string, email: string|null, question: string}} message
   * @returns {Message} Сохранённое сообщение с назначенными id и created_at.
   */
  add: (message) => {
    const messages = db.getAll();
    const newMessage = {
      id: Date.now(),
      ...message,
      created_at: new Date().toISOString()
    };
    messages.push(newMessage);
    fs.writeFileSync(dbPath, JSON.stringify(messages, null, 2));
    return newMessage;
  }
};

// Грузим сообщение из констант, чтобы не хардкодить текст
const MESSAGES = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'constants', 'messages.json'), 'utf8')
);
console.log('✅', MESSAGES.db.ready);

module.exports = db;