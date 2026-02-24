const field = document.getElementById('field');
const colors = ['#ff595e', '#8ac926', '#1982c4'];
const size = 3;
const counterDisplay = document.getElementById('status');
let clicks = 0;

function initGame() {
    field.innerHTML = '';
    clicks = 0;

    for (let i = 0; i < size; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < size; j++) {
            const cell = document.createElement('td');
            cell.classList.add('cell');
            
            const randomColorIndex = Math.floor(Math.random() * colors.length);
            applyColor(cell, randomColorIndex);

            cell.addEventListener('click', () => {
                clicks++;
                counterDisplay.innerText = ('Кол-во ходов: ' + clicks);
                let currentIndex = parseInt(cell.dataset.colorIndex);
                let nextIndex = (currentIndex + 1) % colors.length;
                applyColor(cell, nextIndex);
                checkWin();
            });
            row.appendChild(cell);
        }
        field.appendChild(row);
    }
}

function applyColor(cell, index) {
    cell.dataset.colorIndex = index;
    cell.style.backgroundColor = colors[index];
    cell.style.boxShadow = `0 0 15px ${colors[index]}66`;
}

function checkWin() {
    const allCells = Array.from(document.querySelectorAll('.cell'));
    const firstColor = allCells[0].dataset.colorIndex;
    const isWin = allCells.every(c => c.dataset.colorIndex === firstColor);

    if (isWin) {
        setTimeout(() => {
            alert(`Готово! Ходов: ${clicks}`);
            initGame();
        }, 100);
    }
}

initGame();