document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const startButton = document.getElementById('start-button');
    const discoverButton = document.getElementById('discover-button');
    const postsContainer = document.querySelector('.posts-container');
    const heartMenderGame = document.getElementById('heart-mender-game');
    const puzzlePiecesContainer = document.getElementById('puzzle-pieces-container');
    const targetArea = document.getElementById('target-area');

    const postsContent = [
        '"Fingir que não vi é mais fácil."',
        '"Quem pensa diferente merece nada."',
        '"Desculpa, estou ocupado demais com a minha vida."',
        '"Você está errado, minha opinião que importa."',
        '"Curtidas valem mais que abraço."'
    ];

    let gameInjected = false;

    startButton.addEventListener('click', () => {
        introScreen.classList.remove('active');
        setTimeout(() => {
            introScreen.style.display = 'none';
            mainContent.style.display = 'flex';
            setTimeout(() => {
                mainContent.classList.add('active');
                injectPosts();
                setupCrackedHearts();
                setTimeout(() => injectHeartMenderGame(), 1000);
            }, 50);
        }, 800);
    });

    function injectPosts() {
        postsContent.forEach((content, index) => {
            const postDiv = document.createElement('div');
            postDiv.className = 'post';
            const p = document.createElement('p');
            p.textContent = content;
            postDiv.appendChild(p);
            postsContainer.appendChild(postDiv);
            setTimeout(() => {
                postDiv.style.opacity = 1;
                postDiv.style.transform = 'translateY(0)';
            }, 300 + index * 100);
        });
    }

    function setupCrackedHearts() {
        const heartChar = '💔';
        for (let i = 0; i < 8; i++) {
            const heart = document.createElement('div');
            heart.className = 'cracked-heart';
            heart.textContent = heartChar;
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.animationDelay = `${Math.random() * 10}s`;
            mainContent.appendChild(heart);
        }
    }

    const piecesData = [
        // Coordenadas ajustadas para formar o coração (centro da área alvo 250x250)
        { id: 1, text: "Empatia", targetX: 125, targetY: 205, rotation: -15 }, 
        { id: 2, text: "Presença", targetX: 70, targetY: 70, rotation: -5 }, 
        { id: 3, text: "Escuta", targetX: 180, targetY: 70, rotation: 20 }, 
        { id: 4, text: "Respeito", targetX: 125, targetY: 135, rotation: 10 } 
    ];

    let piecesPlaced = 0;

    function injectHeartMenderGame() {
        if (gameInjected) return;
        gameInjected = true;
        heartMenderGame.classList.add('active');
        piecesData.forEach(data => {
            const piece = document.createElement('div');
            piece.className = 'puzzle-piece';
            piece.setAttribute('data-id', data.id);
            piece.setAttribute('data-target-x', data.targetX);
            piece.setAttribute('data-target-y', data.targetY);
            piece.style.setProperty('--rotation', data.rotation);
            piece.textContent = data.text;
            piece.setAttribute('draggable', true);
            puzzlePiecesContainer.appendChild(piece);
        });
        setupDragAndDrop();
    }

    function setupDragAndDrop() {
        const pieces = document.querySelectorAll('.puzzle-piece');
        pieces.forEach(piece => {
            piece.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', piece.getAttribute('data-id'));
                piece.classList.add('dragging');
            });
            piece.addEventListener('dragend', () => piece.classList.remove('dragging'));
        });

        targetArea.addEventListener('dragover', (e) => e.preventDefault());

        targetArea.addEventListener('drop', (e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            const piece = document.querySelector(`[data-id='${id}']`);
            if (!piece || piece.classList.contains('placed')) return;
            const data = piecesData.find(d => d.id == id);
            
            piece.classList.add('placed');
            // Cálculo para centralizar a peça no ponto alvo
            piece.style.left = `${data.targetX - (piece.offsetWidth / 2)}px`;
            piece.style.top = `${data.targetY - (piece.offsetHeight / 2)}px`;
            
            piece.style.transform = 'none';
            targetArea.appendChild(piece);
            piece.setAttribute('draggable', false);
            piecesPlaced++;
            if (piecesPlaced === piecesData.length) winGame();
        });
    }

    function winGame() {
        targetArea.style.border = 'none';
        targetArea.style.boxShadow = '0 0 30px var(--primary-red)';
        targetArea.style.backgroundImage = 'url("Heart_corazón.png")';
        targetArea.style.backgroundSize = 'cover';
        targetArea.style.backgroundPosition = 'center';
        document.querySelectorAll('.puzzle-piece').forEach(p => p.style.opacity = 0);
        discoverButton.style.display = 'block';
    }

    discoverButton.addEventListener('click', () => {
        window.location.href = "https://www.youtube.com/@ÉoThal3s";
    });
});