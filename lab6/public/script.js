// Получение элементов формы и блока вывода
const form = document.getElementById('lorem-form');
const resultatDiv = document.getElementById('resultat');

// Обработка отправки формы
form.addEventListener('submit', async(event) => {
    // Отмена стандартной перезагрузки страницы
    event.preventDefault();

    const words = document.getElementById('words').value;
    const paragraphs = document.getElementById('paragraphs').value;

    try {
        // Отправка GET-запроса к нашему API с query-параметрами
        const response = await fetch(`/api/lorem?words=${words}&paragraphs=${paragraphs}`);
        const data = await response.json();

        if (!response.ok) {
            // Отображение ошибки валидации (статус 400)
            resultatDiv.className = 'erreur';
            resultatDiv.textContent = `Ошибка (${response.status}): ${data.error}`;
        } else {
            // Отображение сгенерированного текста
            resultatDiv.className = '';
            resultatDiv.textContent = data.text;
        }
    } catch (err) {
        // Сообщение при отсутствии соединения с сервером
        resultatDiv.className = 'erreur';
        resultatDiv.textContent = 'Нет соединения с сервером (офлайн-режим).';
    }
});
