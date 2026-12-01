const searchInput = document.querySelector('#serchinput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('input' , () => {
    const text = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const title = card.querySelector('.title').textContent.toLowerCase();
        if (title.includes(text)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});