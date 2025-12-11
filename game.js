// const canvas = document.getElementById('gameCanvas');
// const ctx = canvas.getContext('2d');

// // Get the buttons
// const leftButton = document.getElementById('leftButton');
// const rightButton = document.getElementById('rightButton');
// const restartButton = document.getElementById('restartButton');

// // Load images
// let playerImage = new Image();
// let enemyImage = new Image();
// playerImage.src = 'player.jpg';
// enemyImage.src = 'enemy.png';

// // 1. GAME VARIABLES
// let player = {
//     x: 375,
//     y: 500,
//     width: 50,
//     height: 50,
//     speed: 12
// };
// let enemy = {
//     x: Math.random() * 750,
//     y: 0,
//     width: 50,
//     height: 50,
//     speed: 5
// };
// let score = 0;
// let isGameOver = false;

// // 2. INPUT STATE
// const keys = {
//     ArrowLeft: false,
//     ArrowRight: false
// };

// // Add event listeners to the buttons
// leftButton.addEventListener('touchstart', () => {
//     keys.ArrowLeft = true;
// });
// leftButton.addEventListener('touchend', () => {
//     keys.ArrowLeft = false;
// });
// leftButton.addEventListener('mousedown', () => {
//     keys.ArrowLeft = true;
// });
// leftButton.addEventListener('mouseup', () => {
//     keys.ArrowLeft = false;
// });
// leftButton.addEventListener('mouseleave', () => {
//     keys.ArrowLeft = false;
// });

// rightButton.addEventListener('touchstart', () => {
//     keys.ArrowRight = true;
// });
// rightButton.addEventListener('touchend', () => {
//     keys.ArrowRight = false;
// });
// rightButton.addEventListener('mousedown', () => {
//     keys.ArrowRight = true;
// });
// rightButton.addEventListener('mouseup', () => {
//     keys.ArrowRight = false;
// });
// rightButton.addEventListener('mouseleave', () => {
//     keys.ArrowRight = false;
// });

// // --- KEYBOARD INPUT HANDLING ---
// document.addEventListener('keydown', (event) => {
//     if (event.key in keys) {
//         keys[event.key] = true;
//     }
// });
// document.addEventListener('keyup', (event) => {
//     if (event.key in keys) {
//         keys[event.key] = false;
//     }
// });

// // Add event listener to the restart button
// restartButton.addEventListener('click', restartGame);

// function restartGame() {
//     // Reset game variables
//     player.x = 375;
//     player.y = 500;
//     enemy.x = Math.random() * 750;
//     enemy.y = 0;
//     score = 0;
//     isGameOver = false;
//     restartButton.style.display = 'none';
//     update();
// }

// // 3. THE GAME LOOP
// function update() {
//     if (!playerImage.complete || !enemyImage.complete) {
//         console.log('Images not loaded yet');
//         requestAnimationFrame(update);
//         return;
//     }
//     if (isGameOver) return;
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     // --- MOVEMENT LOGIC ---
//     if (keys.ArrowLeft && player.x > 0) {
//         player.x -= player.speed;
//     }
//     if (keys.ArrowRight && player.x < canvas.width - player.width) {
//         player.x += player.speed;
//     }

//     // --- ENEMY LOGIC ---
//     enemy.y += enemy.speed;
//     if (enemy.y > canvas.height) {
//         enemy.y = 0;
//         enemy.x = Math.random() * (canvas.width - enemy.width);
//         score++;
//         if (score % 5 === 0) {
//             enemy.speed += 3;
//         }
//     }

//     // --- COLLISION DETECTION ---
//     if (player.x < enemy.x + enemy.width &&
//         player.x + player.width > enemy.x &&
//         player.y < enemy.y + enemy.height &&
//         player.y + player.height > enemy.y) {
//         isGameOver = true;
//         ctx.fillStyle = "rgba(0,0,0,0.7)";
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
//         ctx.fillStyle = "white";
//         ctx.font = "40px Arial";
//         ctx.textAlign = "center";
//         ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2.2);
//         ctx.font = "20px Arial";
//         ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 100);
//         ctx.fillText("Press Restart to play again", canvas.width / 2, canvas.height / 2 + 130);
//         restartButton.style.display = 'block';
//         return;
//     }

//     // --- DRAWING ---
//     ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);
//     ctx.drawImage(enemyImage, enemy.x, enemy.y, enemy.width, enemy.height);
//     ctx.fillStyle = "white";
//     ctx.font = "20px Arial";
//     ctx.textAlign = "left";
//     ctx.fillText("Score: " + score, 10, 30);

//     requestAnimationFrame(update);
// }

// update();










const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const audio = document.getElementById('game-audio');

// Get the buttons
const leftButton = document.getElementById('leftButton');
const rightButton = document.getElementById('rightButton');
const restartButton = document.getElementById('restartButton');

// 1. GAME VARIABLES
let player = {
  x: 375,
  y: 500,
  width: 50,
  height: 50,
  speed: 8
};
let enemies = [];
let score = 0;
let isGameOver = false;

// Create initial enemies
for (let i = 0; i < 5; i++) {
  enemies.push({
    x: Math.random() * 750,
    y: Math.random() * -200,
    width: 50,
    height: 50,
    speed: 5
  });
}

// 2. INPUT STATE
const keys = {
  ArrowLeft: false,
  ArrowRight: false
};

// Add event listeners to the buttons
leftButton.addEventListener('touchstart', () => {
  keys.ArrowLeft = true;
});
leftButton.addEventListener('touchend', () => {
  keys.ArrowLeft = false;
});
leftButton.addEventListener('mousedown', () => {
  keys.ArrowLeft = true;
});
leftButton.addEventListener('mouseup', () => {
  keys.ArrowLeft = false;
});
leftButton.addEventListener('mouseleave', () => {
  keys.ArrowLeft = false;
});

rightButton.addEventListener('touchstart', () => {
  keys.ArrowRight = true;
});
rightButton.addEventListener('touchend', () => {
  keys.ArrowRight = false;
});
rightButton.addEventListener('mousedown', () => {
  keys.ArrowRight = true;
});
rightButton.addEventListener('mouseup', () => {
  keys.ArrowRight = false;
});
rightButton.addEventListener('mouseleave', () => {
  keys.ArrowRight = false;
});

// --- KEYBOARD INPUT HANDLING ---
document.addEventListener('keydown', (event) => {
  if (event.key in keys) {
    keys[event.key] = true;
  }
});
document.addEventListener('keyup', (event) => {
  if (event.key in keys) {
    keys[event.key] = false;
  }
});

// Add event listener to the restart button
restartButton.addEventListener('click', restartGame);

function restartGame() {
  // Reset game variables
  player.x = 375;
  player.y = 500;
  enemies = [];
  for (let i = 0; i < 5; i++) {
    enemies.push({
      x: Math.random() * 750,
      y: Math.random() * -200,
      width: 50,
      height: 50,
      speed: 5
    });
  }
  score = 0;
  isGameOver = false;
  restartButton.style.display = 'none';
  audio.currentTime = 0; // Reset audio
  audio.play(); // Play audio
  update();
}

function drawEgg(ctx, x, y, width, height) {
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, 2 * Math.PI);
  ctx.fillStyle = 'orange';
  ctx.fill();
  ctx.strokeStyle = 'orange';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawRock(ctx, x, y, width, height) {
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y);
  ctx.lineTo(x + width, y + height / 4);
  ctx.lineTo(x + width * 3 / 4, y + height / 2);
  ctx.lineTo(x + width, y + height * 3 / 4);
  ctx.lineTo(x + width / 2, y + height);
  ctx.lineTo(x, y + height * 3 / 4);
  ctx.lineTo(x + width / 4, y + height / 2);
  ctx.lineTo(x, y + height / 4);
  ctx.closePath();
  ctx.fillStyle = 'black';
  ctx.fill();
}

// 3. THE GAME LOOP
function update() {
  if (!isGameOver) {
    if (audio.paused) {
      audio.play();
    }
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // --- MOVEMENT LOGIC ---
  if (keys.ArrowLeft && player.x > 0) {
    player.x -= player.speed;
  }
  if (keys.ArrowRight && player.x < canvas.width - player.width) {
    player.x += player.speed;
  }

  // --- ENEMY LOGIC ---
  for (let i = 0; i < enemies.length; i++) {
    enemies[i].y += enemies[i].speed;
    if (enemies[i].y > canvas.height) {
      enemies[i].y = Math.random() * -200;
      enemies[i].x = Math.random() * (canvas.width - enemies[i].width);
      score++;
      if (score % 5 === 0) {
        enemies.push({
          x: Math.random() * 750,
          y: Math.random() * -200,
          width: 50,
          height: 50,
          speed: 5
        });
      }
    }
  }

  // --- COLLISION DETECTION ---
  for (let i = 0; i < enemies.length; i++) {
    if (player.x < enemies[i].x + enemies[i].width &&
      player.x + player.width > enemies[i].x &&
      player.y < enemies[i].y + enemies[i].height &&
      player.y + player.height > enemies[i].y) {
      isGameOver = true;
      audio.pause()
      ctx.fillStyle = "rgba(0,0,0,0.7)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "white";
      ctx.font = "40px Arial";
      ctx.textAlign = "center";
      ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2.5);
      ctx.font = "20px Arial";
      ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 85);
      ctx.fillText("Press Restart to play again", canvas.width / 2, canvas.height / 2 + 125);
      restartButton.style.display = 'block';
      return;
    }
  }

  // --- DRAWING ---
  drawEgg(ctx, player.x, player.y, player.width, player.height);
  for (let i = 0; i < enemies.length; i++) {
    drawRock(ctx, enemies[i].x, enemies[i].y, enemies[i].width, enemies[i].height);
  }
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.textAlign = "left";
  ctx.fillText("Score: " + score, 10, 30);
  requestAnimationFrame(update);
}
update();