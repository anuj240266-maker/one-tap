const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stack = [];
let blockWidth = 200;
let blockHeight = 30;
let speed = 4;
let direction = 1;
let currentX = 0;
let score = 0;
let gameOver = false;

let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("score").innerText =
  "Score: 0 | High: " + highScore;

function randomColor() {
  return `hsl(${Math.random() * 360}, 70%, 60%)`;
}

function createBase() {
  stack.push({
    x: canvas.width / 2 - blockWidth / 2,
    y: canvas.height - 100,
    width: blockWidth,
    color: randomColor()
  });
}

function drawStack() {
  stack.forEach(block => {
    ctx.fillStyle = block.color;
    ctx.fillRect(block.x, block.y, block.width, blockHeight);
  });
}

function drawMovingBlock() {
  ctx.fillStyle = randomColor();
  ctx.fillRect(currentX, stack[stack.length - 1].y - blockHeight, blockWidth, blockHeight);
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  currentX += speed * direction;

  if (currentX + blockWidth > canvas.width || currentX < 0) {
    direction *= -1;
  }

  drawStack();
  drawMovingBlock();

  requestAnimationFrame(update);
}

function dropBlock() {
  if (gameOver) return;

  const lastBlock = stack[stack.length - 1];
  const overlap =
    Math.min(currentX + blockWidth, lastBlock.x + lastBlock.width) -
    Math.max(currentX, lastBlock.x);

  if (overlap > 0) {
    blockWidth = overlap;

    stack.push({
      x: Math.max(currentX, lastBlock.x),
      y: lastBlock.y - blockHeight,
      width: blockWidth,
      color: randomColor()
    });

    score++;
    speed += 0.3; // increases difficulty

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
    }

    document.getElementById("score").innerText =
      "Score: " + score + " | High: " + highScore;
  } else {
    gameOver = true;
    setTimeout(() => {
      alert("Game Over!\nScore: " + score);
      location.reload();
    }, 200);
  }
}

canvas.addEventListener("click", dropBlock);
canvas.addEventListener("touchstart", dropBlock);

createBase();
update();