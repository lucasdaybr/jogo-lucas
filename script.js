const words = ["JavaScript", "HTML", "CSS", "Jogo", "Caça"];
const gridSize = 10;
const wordSearchGrid = document.getElementById("word-search");
const restartButton = document.getElementById("restart-button");

let grid = [];

// Função para criar a grade do jogo
function createGrid() {
    grid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));

    // Colocar palavras na grade
    words.forEach(word => {
        placeWord(word);
    });

    // Preencher as células vazias com letras aleatórias
    fillEmptyCells();

    // Renderizar a grade
    renderGrid();
}

// Função para colocar uma palavra na grade
function placeWord(word) {
    const directions = [
        { dx: 1, dy: 0 }, // Horizontal
        { dx: 0, dy: 1 }, // Vertical
        { dx: 1, dy: 1 }, // Diagonal
        { dx: -1, dy: 1 } // Diagonal invertida
    ];

    let placed = false;
    while (!placed) {
        const direction = directions[Math.floor(Math.random() * directions.length)];
        const x = Math.floor(Math.random() * gridSize);
        const y = Math.floor(Math.random() * gridSize);

        if (canPlaceWord(x, y, word, direction)) {
            for (let i = 0; i < word.length; i++) {
                grid[y + i * direction.dy][x + i * direction.dx] = word[i];
            }
            placed = true;
        }
    }
}

// Função para verificar se é possível colocar a palavra
function canPlaceWord(x, y, word, direction) {
    for (let i = 0; i < word.length; i++) {
        const nx = x + i * direction.dx;
        const ny = y + i * direction.dy;
        if (nx < 0 || ny < 0 || nx >= gridSize || ny >= gridSize || grid[ny][nx] !== '') {
            return false;
        }
    }
    return true;
}

// Função para preencher as células vazias com letras aleatórias
function fillEmptyCells() {
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            if (grid[y][x] === '') {
                grid[y][x] = String.fromCharCode(65 + Math.floor(Math.random() * 26)); // A-Z
            }
        }
    }
}

// Função para renderizar a grade na tela
function renderGrid() {
    wordSearchGrid.innerHTML = '';
    grid.forEach((row, y) => {
        row.forEach((cell, x) => {
            const span = document.createElement('span');
            span.textContent = cell;
            span.dataset.x = x;
            span.dataset.y = y;
            span.addEventListener('click', handleCellClick);
            wordSearchGrid.appendChild(span);
        });
    });
}

// Função para lidar com o clique nas células
function handleCellClick(event) {
    const cell = event.target;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    const letter = grid[y][x];

    // Verifica se o clique está correto (pode ser expandido para lógica de verificação de palavras)
    console.log(`Você clicou na letra: ${letter}`);
}

// Reiniciar o jogo
restartButton.addEventListener('click', createGrid);

// Iniciar o jogo
createGrid();