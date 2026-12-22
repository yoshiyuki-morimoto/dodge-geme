console.log("読み込み成功")
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let x = 180;
let y = 440;
let width = 40;
let height = 40;

let speed = 5;
const keys = {};

let obstacles = [];

let frameCount = 0;

let score = 0;

let isGameOver = false;

function movePlayer(event) {
    const rect = 
    canvas.getBoundingClientRect();

    const touchX = 
    (event.clientX - rect.left) * canvas.width / rect.width;

    x = touchX - width / 2;
    x = Math.max(0, Math.min(x, canvas.width - width));

}
canvas.addEventListener("pointerdown", 
    function(event) {
        if (isGameOver) {
            restartGame();
            return;
        }
canvas.setPointerCapture(event.pointerId);
    movePlayer(event);
});
canvas.addEventListener("pointermove",
function(event) {
        if (!isGameOver && event.buttons === 1) {
            movePlayer(event);
        }
});
function createObstacl() {
    const obstacle = {
        x: Math.random() * (canvas.width - 40),
        y: -40,
        width: 40,
        height: 40,
        speed: 3 + 0.3 * score
    };

    obstacles.push(obstacle);
}
function updateObstacles() {
    for (let obstacle of obstacles) {
        obstacle.y += obstacle.speed;
    }

    obstacles = 
    obstacles.filter(function(obstacle) {
        return obstacle.y < canvas.height;
    });
}
function drawObstacles() {
    ctx.fillStyle = "red";

    for (let obstacle of obstacles) {
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );
    }
}
function isCollision(obstacle) {
    return (
        x < obstacle.x + obstacle.width &&
        x + width > obstacle.x &&
        y < obstacle.y + obstacle.height &&
        y + height > obstacle.y
    );
}
function checkCollisions() {
    for (let obstacle of obstacles) {
        if (isCollision(obstacle)) {
            return true;
        }
    }
    return false;
}
function drawGameOver() {
    ctx.fillStyle = "white";
    ctx.font = "30px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "GAME OVER",
        canvas.width / 2, 
        canvas.height / 2
    );

    ctx.font = "18px Arial";

    ctx.fillText("press Enter to Restart",
        canvas.width / 2, 
        canvas.height / 2 + 40
    );
}
document.addEventListener("keydown", function(event) {
    keys[event.key] = true;

    if (event.key === "Enter" && isGameOver) {
        restartGame();
    }
});
document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "deepskyblue";
    ctx.fillRect(x, y, width, height);
}

function update() {
    if(keys["ArrowRight"]) {
        x += speed;
    }
    if(keys["ArrowLeft"]) {
        x -= speed;
    }
    x = Math.max(0, Math.min(x, canvas.width - width));
}
function drawScore(){
    console.log(score);
    ctx.fillStyle = "yellow";
    ctx.fillRect(10, 30, 150, 40);

    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Score:" + score, 10, 30);
}
function restartGame() {
    x = 180;
    y = 440;

    obstacles = [];
    frameCount = 0;
    score = 0;

    isGameOver = false;

    gameLoop();
}
function gameLoop() {
    frameCount += 1;

    if (frameCount % 60 === 0) {
        createObstacl();
        score += 1;
    }

    update();
    updateObstacles();

    draw();
    drawObstacles();
    drawScore();

    if (checkCollisions()) {
        isGameOver = true;
        drawGameOver();
        return;
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();