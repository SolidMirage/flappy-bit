let rectX = 400;
let numObstacles = 3;
let obstacles = [];
let obstacleYLimits = {minY: 150, maxY: 300};
let bird;
let birdStart = {x:100,y:250};
let canvasWidth = 400;
let canvasHeight = 400;

let port;
let connectBtn;

function setup() {
  
  createCanvas(canvasWidth, canvasHeight);

  port = createSerial();
  let usedPorts = usedSerialPorts();
  if (usedPorts.length > 0) {
    port.open(usedPorts[0], 115200);
  }

  // any other ports can be opened via a dialog after
  // user interaction (see connectBtnClick below)

  connectBtn = createButton("Connect to Arduino");
  connectBtn.position(80, 350);
  connectBtn.mousePressed(connectBtnClick);

  bird = new Bird(birdStart.x, birdStart.y,25,25);
  generateObstacles();
}

function connectBtnClick() {
  if (!port.opened()) {
    port.open(115200);
  } else {
    port.close();
  }
}

function draw() {
  background(220);

  if(port.available()){
    bird.startJump();
    console.log(port.read());
  }

  if(checkCollisions()){
    resetGame();
    alert("game over");
  }
  updateObstacles();
  updateBird();
  drawObstacles();
  drawBird();
}

function checkSerial(){

}

function resetGame(){
  bird.x = birdStart.x;
  bird.y = birdStart.y;
  obstacles=[];
  generateObstacles();
}

function checkCollisions(){
  for(let i = 0; i < numObstacles; i++){
    if(obstacles[i].checkCollision(bird.x, bird.y, bird.w, bird.h)){
      return true;
    }
  }
  if(bird.checkCollision()){
    return true;
  }
  return false;
}

function generateObstacles(){
  for(let i = 0; i < numObstacles; i++){
    obstacles.push(new ObstaclePair((canvasWidth+(canvasWidth/numObstacles)*i),50,100,obstacleYLimits.minY, obstacleYLimits.maxY));
    // obstacles.push(new Obstacle((canvasWidth+((canvasWidth/numObstacles)*i)),0,50,100,canvasWidth, canvasHeight));
  }
}

function updateObstacles(){
  for(let i = 0; i < numObstacles; i++){
    obstacles[i].update();
  }
}

function drawObstacles(){
  for(let i = 0; i < numObstacles; i++){
    obstacles[i].draw();
  }
}

function updateBird(){
  bird.update();
}

function drawBird(){
  bird.draw();
}



