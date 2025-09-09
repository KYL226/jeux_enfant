  // Configuration du jeu
  const colors = {
    'rouge': '#ff0000',
    'bleu': '#0000ff',
    'vert': '#00cc00',
    'jaune': '#ffff00',
     'orange': '#ffa500',
    'violet': '#800080', 
    'rose': '#ff69b4',
    'marron': '#8b4513',
    'noir': '#000000',
    'blanc': '#ffffff',
    'gris': '#808080',
    'turquoise': '#40e0d0'
};

// Sélection des éléments du DOM
const startBtn = document.getElementById('startBtn');
const replayBtn = document.getElementById('replayBtn');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const colorsContainer = document.getElementById('colorsContainer');
const levelSelect = document.getElementById('level');

// Variables du jeu
let currentColor = '';
let score = 0;
let total = 0;
let speech = new SpeechSynthesisUtterance();
speech.lang = 'fr-FR';
speech.rate = 0.9;
speech.pitch = 1.1;

// Créer les boîtes de couleurs
function createColorBoxes(level) {
    colorsContainer.innerHTML = '';
    
    // Déterminer combien de couleurs afficher en fonction du niveau
    let colorCount = 4;
    if (level === 'medium') colorCount = 6;
    else if (level === 'hard') colorCount = 8;
    
    // Choisir les couleurs aléatoirement
    let colorNames = Object.keys(colors);
    let selectedColors = [];
    
    while (selectedColors.length < colorCount) {
        let randomIndex = Math.floor(Math.random() * colorNames.length);
        let colorName = colorNames[randomIndex];
        
        if (!selectedColors.includes(colorName)) {
            selectedColors.push(colorName);
            
            // Créer la boîte de couleur
            const colorBox = document.createElement('div');
            colorBox.className = 'color-box';
            colorBox.style.backgroundColor = colors[colorName];
            colorBox.dataset.color = colorName;
            colorBox.addEventListener('click', checkAnswer);
            colorsContainer.appendChild(colorBox);
        }
    }
    
    return selectedColors;
}

// Fonction pour démarrer le jeu
function startGame() {
    // Réinitialiser le jeu si on rejoue
    if (total > 0) {
        score = 0;
        total = 0;
        scoreEl.textContent = score;
        totalEl.textContent = total;
    }
    
    // Créer les couleurs selon le niveau choisi
    const availableColors = createColorBoxes(levelSelect.value);
    
    // Activer/désactiver les boutons
    startBtn.textContent = "Nouvelle partie";
    replayBtn.disabled = false;
    
    // Demander une couleur
    askForColor(availableColors);
}

// Fonction pour demander une couleur aléatoire
function askForColor(availableColors) {
    // Choisir une couleur aléatoire parmi celles disponibles
    const randomIndex = Math.floor(Math.random() * availableColors.length);
    currentColor = availableColors[randomIndex];
    
    // Mettre à jour le feedback
    feedbackEl.textContent = "Trouve la couleur...";
    feedbackEl.className = 'feedback';
    
    // Message vocal
    speech.text = `Montre-moi où est la couleur ${currentColor}`;
    window.speechSynthesis.speak(speech);
}

// Vérifier la réponse
function checkAnswer(event) {
    total++;
    totalEl.textContent = total;
    
    const selectedColor = event.target.dataset.color;
    
    if (selectedColor === currentColor) {
        score++;
        scoreEl.textContent = score;
        feedbackEl.textContent = "Bravo ! C'est correct !";
        feedbackEl.className = 'feedback correct';
        
        // Message vocal de félicitation
        speech.text = "Bravo ! C'est correct !";
        window.speechSynthesis.speak(speech);
        
        // Attendre un peu avant de demander une nouvelle couleur
        setTimeout(() => {
            const availableColors = Array.from(colorsContainer.children).map(box => box.dataset.color);
            askForColor(availableColors);
        }, 2000);
    } else {
        feedbackEl.textContent = `Oups ! Ce n'est pas ${currentColor}. Essaie encore.`;
        feedbackEl.className = 'feedback incorrect';
        
        // Message vocal d'encouragement
        speech.text = `Oups ! Ce n'est pas ${currentColor}. Essaie encore.`;
        window.speechSynthesis.speak(speech);
    }
}

// Répéter la couleur demandée
function replayColor() {
    speech.text = `Montre-moi où est la couleur ${currentColor}`;
    window.speechSynthesis.speak(speech);
}

// Gestionnaires d'événements
startBtn.addEventListener('click', startGame);
replayBtn.addEventListener('click', replayColor);
levelSelect.addEventListener('change', () => {
    if (total > 0) {
        feedbackEl.textContent = "Changement de niveau. Appuyez sur 'Commencer' pour une nouvelle partie.";
        feedbackEl.className = 'feedback';
    }
});

/*const colors = {
    'rouge': '#ff0000', 'bleu': '#0000ff', 'vert': '#00cc00', 'jaune': '#ffff00',
    'orange': '#ffa500', 'violet': '#800080', 'rose': '#ff69b4', 'marron': '#8b4513',
    'noir': '#000000', 'blanc': '#ffffff', 'gris': '#808080', 'turquoise': '#40e0d0'
  };
  
  const [startBtn, replayBtn, feedbackEl, scoreEl, totalEl, colorsContainer, levelSelect] = 
    ['startBtn', 'replayBtn', 'feedback', 'score', 'total', 'colorsContainer', 'level'].map(id => document.getElementById(id));
  
  let currentColor = '', score = 0, total = 0;
  let speech = new SpeechSynthesisUtterance('', 'fr-FR', 0.9, 1.1);
  
  const createColorBoxes = (level) => {
    colorsContainer.innerHTML = '';
    const colorCount = {easy: 4, medium: 6, hard: 8}[level] || 4;
    const selectedColors = [];
    while (selectedColors.length < colorCount) {
      const colorName = Object.keys(colors)[Math.floor(Math.random() * 12)];
      if (!selectedColors.includes(colorName)) {
        selectedColors.push(colorName);
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = colors[colorName];
        colorBox.dataset.color = colorName;
        colorBox.addEventListener('click', checkAnswer);
        colorsContainer.appendChild(colorBox);
      }
    }
    return selectedColors;
  };
  
  const askForColor = (availableColors) => {
    currentColor = availableColors[Math.floor(Math.random() * availableColors.length)];
    feedbackEl.textContent = "Trouve la couleur...";
    feedbackEl.className = 'feedback';
    speech.text = `Montre-moi où est la couleur ${currentColor}`;
    window.speechSynthesis.speak(speech);
  };
  
  const checkAnswer = (event) => {
    totalEl.textContent = ++total;
    const selectedColor = event.target.dataset.color;
    const isCorrect = selectedColor === currentColor;
    scoreEl.textContent = isCorrect ? ++score : score;
    feedbackEl.textContent = isCorrect ? "Bravo ! C'est correct !" : `Oups ! Ce n'est pas ${currentColor}. Essaie encore.`;
    feedbackEl.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    speech.text = isCorrect ? "Bravo ! C'est correct !" : `Oups ! Ce n'est pas ${currentColor}. Essaie encore.`;
    window.speechSynthesis.speak(speech);
    if (isCorrect) setTimeout(() => askForColor(Array.from(colorsContainer.children).map(box => box.dataset.color)), 2000);
  };
  
  const startGame = () => {
    if (total > 0) score = total = 0;
    scoreEl.textContent = totalEl.textContent = 0;
    const availableColors = createColorBoxes(levelSelect.value);
    startBtn.textContent = "Nouvelle partie";
    replayBtn.disabled = false;
    askForColor(availableColors);
  };
  
  startBtn.addEventListener('click', startGame);
  replayBtn.addEventListener('click', () => {
    speech.text = `Montre-moi où est la couleur ${currentColor}`;
    window.speechSynthesis.speak(speech);
  });
  levelSelect.addEventListener('change', () => {
    if (total > 0) feedbackEl.textContent = "Changement de niveau. Appuyez sur 'Commencer' pour une nouvelle partie.";
  });
  */   