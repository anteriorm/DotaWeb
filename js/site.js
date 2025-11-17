function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('ru-RU');
    document.title = `Dota 2 - ${time}`;
}
setInterval(updateClock, 1000);

function showDate() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    };
    const dateString = now.toLocaleDateString('ru-RU', options);
    alert(`Текущая дата: ${dateString}`);
}

function changeBackground() {
    const themes = [
        'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
        'linear-gradient(135deg, #533483 0%, #1a1a2e 100%)'
    ];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    document.body.style.background = randomTheme;
    alert('Фон изменен!');
}

document.addEventListener('DOMContentLoaded', function () {
    updateClock();
});