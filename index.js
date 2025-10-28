// script.js
const doors = document.querySelectorAll('.door');
const message = document.getElementById('message');

// On choisit aléatoirement quelle porte cache la Reine des Glaces
const queenDoor = Math.floor(Math.random() * 3) + 1;

doors.forEach(door => {
  door.addEventListener('click', () => {
    const selected = parseInt(door.dataset.door);

    if (selected === queenDoor) {
      message.textContent = "🎉 Bravo ! Vous avez trouvé la Reine des Glaces !";
      message.style.color = "blue";
    } else {
      message.textContent = "❌ Ce n'est pas la bonne porte... Essayez encore !";
      message.style.color = "red";
    }
  });
});

// index.js
// Ce fichier peut rester vide pour l'instant, ou être utilisé pour des fonctionnalités supplémentaires à l'avenir.