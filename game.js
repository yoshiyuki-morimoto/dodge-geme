console.log("読み込み成功")
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let x = 180;
let y = 440;
let width = 40;
let height = 40;

let speed = 5;
const keys = {};
document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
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

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();