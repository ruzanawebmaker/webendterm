// 1. Функция поиска артистов
const searchInput = document.getElementById('artistSearch');
if (searchInput) {
    searchInput.addEventListener('keyup', function() {
        let filter = searchInput.value.toLowerCase();
        let cards = document.querySelectorAll('.artist-card');

        cards.forEach(card => {
            let name = card.querySelector('h3').innerText.toLowerCase();
            if (name.includes(filter)) {
                card.style.display = ""; // Показываем
            } else {
                card.style.display = "none"; // Прячем
            }
        });
    });
}

// 2. Красивое приветствие в консоли (преподы это заметят)
console.log("Project by Ruzana, Group DJ-2503. End-term mode active!");