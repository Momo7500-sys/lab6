const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Раздача статических файлов (HTML, CSS, JS, манифест, sw.js, картинки) из папки public
app.use(express.static(path.join(__dirname, "public")));

// Главная страница
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Страница "О себе"
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "about.html"));
});

// Базовый маршрут статуса сервера (из общего задания)
app.get("/api/status", (req, res) => {
    res.json({
        status: "ok",
        server: "Express.js",
        variant: 19,
        timestamp: new Date().toISOString()
    });
});

// Вариант 19: Генератор Lorem Ipsum (кастомный)
// GET /api/lorem?words=50&paragraphs=3
app.get("/api/lorem", (req, res) => {
    const wordsRaw = req.query.words !== undefined ? req.query.words : "20";
    const paragraphsRaw = req.query.paragraphs !== undefined ? req.query.paragraphs : "1";

    const words = Number(wordsRaw);
    const paragraphs = Number(paragraphsRaw);

    // Валидация: положительные целые числа в разумном диапазоне (1..500 слов, 1..20 параграфов)
    if (!Number.isInteger(words) ||
        !Number.isInteger(paragraphs) ||
        words < 1 || words > 500 ||
        paragraphs < 1 || paragraphs > 20
    ) {
        return res.status(400).json({
            error: "Параметры words (1–500) и paragraphs (1–20) должны быть положительными целыми числами"
        });
    }

    const dictionary = new Array(
        "lorem", "ipsum", "dolor", "sit", "amet", "consectetur",
        "adipiscing", "elit", "sed", "do", "eiusmod", "tempor",
        "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua",
        "historia", "antiquitas", "archivum", "chronologia", "cultura"
    );

    const paragraphList = new Array();

    for (let p = 0; p < paragraphs; p++) {
        const currentWords = new Array();
        for (let w = 0; w < words; w++) {
            let word = dictionary[(p * words + w) % dictionary.length];
            if (w === 0) {
                word = word.charAt(0).toUpperCase() + word.slice(1);
            }
            currentWords.push(word);
        }
        paragraphList.push(currentWords.join(" ") + ".");
    }

    res.json({
        words: words,
        paragraphs: paragraphs,
        text: paragraphList.join("\n\n")
    });
});

// Обработка несуществующих маршрутов (404)
app.use((req, res) => {
    res.status(404).json({ error: "Маршрут не найден" });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
