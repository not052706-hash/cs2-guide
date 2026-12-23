/**
 * @file CS2 Pro Guide — Express-сервер.
 * Обслуживает статику из `public/`, предоставляет REST API для фронтенда.
 * Справочные данные и тексты сообщений хранятся в `backend/constants/*.json`.
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const db = require('./db');

/**
 * Загружает JSON-константу из папки `constants`.
 * @param {string} name Имя файла без расширения (например, `tips`).
 * @returns {*} Распарсенные данные.
 */
function loadConstant(name) {
  const filePath = path.join(__dirname, 'constants', `${name}.json`);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

/** @type {Object<string, {title: string, items: string[]}>} */
const TIPS = loadConstant('tips');

/** @type {Array<{name: string, tips: string, smokes: string, training: string}>} */
const MAPS = loadConstant('maps');

/** @type {{contact: Object, server: Object}} */
const MESSAGES = loadConstant('messages');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

/**
 * GET /api/tips
 * Возвращает справочные советы по категориям.
 * @returns {Object<string, {title: string, items: string[]}>}
 */
app.get('/api/tips', (req, res) => {
  res.json(TIPS);
});

/**
 * GET /api/maps
 * Возвращает список карт с подсказками.
 * @returns {Array<{name: string, tips: string, smokes: string, training: string}>}
 */
app.get('/api/maps', (req, res) => {
  res.json(MAPS);
});

/**
 * POST /api/contact
 * Принимает обращение пользователя и сохраняет в JSON-БД.
 * @body {string} name             Имя отправителя (обязательно).
 * @body {string} [email]          Email (необязательно).
 * @body {string} question         Текст вопроса (обязательно).
 * @returns {{success: true, id: number, message: string} | {error: string}}
 */
app.post('/api/contact', (req, res) => {
  const { name, email, question } = req.body;
  if (!name || !question) {
    return res.status(400).json({ error: MESSAGES.contact.missingFields });
  }
  try {
    const saved = db.add({ name, email: email || null, question });
    res.json({ success: true, id: saved.id, message: MESSAGES.contact.success });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: MESSAGES.contact.saveError });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(MESSAGES.server.started.replace('{port}', PORT));
});