const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Раздача статических файлов (HTML, CSS, JS, манифест, service worker) из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Маршрут для главной страницы
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Маршрут для страницы «О приложении»
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Базовый словарь слов для генерации текста Lorem Ipsum
const wordBank = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
    "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
    "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
    "velit", "esse", "cillum", "eu", "fugiat", "nulla", "pariatur"
];

// Вариант 19: API генератора Lorem Ipsum
app.get('/api/lorem', (req, res) => {
    // Получение query-параметров со значениями по умолчанию (20 слов, 1 параграф)
    const wordsParam = req.query.words !== undefined ? req.query.words : '20';
    const paragraphsParam = req.query.paragraphs !== undefined ? req.query.paragraphs : '1';

    // Преобразование параметров в числа
    const words = Number(wordsParam);
    const paragraphs = Number(paragraphsParam);

    // Валидация: проверка на положительные целые числа в допустимом диапазоне
    if (!Number.isInteger(words) || words < 1 || words > 500 ||
        !Number.isInteger(paragraphs) || paragraphs < 1 || paragraphs > 20
    ) {
        return res.status(400).json({
            error: "Invalid parameters: 'words' (1-500) and 'paragraphs' (1-20) must be positive integers"
        });
    }

    // Генерация параграфов и слов
    const resultParagraphs = [];

    for (let p = 0; p < paragraphs; p++) {
        const paragraphWords = [];
        for (let w = 0; w < words; w++) {
            // Выбор слова из массива по кругу с помощью остатка от деления
            const word = wordBank[w % wordBank.length];
            // Первое слово каждого параграфа начинается с заглавной буквы
            if (w === 0) {
                paragraphWords.push(word.charAt(0).toUpperCase() + word.slice(1));
            } else {
                paragraphWords.push(word);
            }
        }
        resultParagraphs.push(paragraphWords.join(' ') + '.');
    }

    // Объединение параграфов в единый текст
    const generatedText = resultParagraphs.join('\n\n');

    // Отправка JSON-ответа согласно формату задания
    res.json({
        words: words,
        paragraphs: paragraphs,
        text: generatedText
    });
});

// Обработка несуществующих маршрутов (ошибка 404)
app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// Запуск сервера на указанном порту
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
