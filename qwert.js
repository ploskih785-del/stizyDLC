// Пример функции для кнопок "Подробнее"
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        alert("Детали предложения будут добавлены скоро!");
    });
});
