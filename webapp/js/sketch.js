let rectX = 400;
let numObstacles = 3;
let obstacles = [];
let obstacleWidth = 50;
let obstacleMidSpace = 100;
let obstacleYLimits = {minY: 150, maxY: 300};
let bird;
let birdStart = {x:100,y:250};
let canvasWidth = 400;
let canvasHeight = 400;

let score = 0;

let port;
let connectBtn;

let gameState = "play";

let timeOverStart = 0;
let timeOverDelay = 2000;

function setup() {
  
  createCanvas(canvasWidth, canvasHeight);

  port = createSerial();
  let usedPorts = usedSerialPorts();
  if (usedPorts.length > 0) {
    port.open(usedPorts[0], 115200);
  }

  // any other ports can be opened via a dialog after
  // user interaction (see connectBtnClick below)

  connectBtn = createButton("Connect to Serial");
  connectBtn.position(80, 350);
  connectBtn.mousePressed(connectBtnClick);

  bird = new Bird(birdStart.x, birdStart.y,25,25);
  generateObstacles();
}

function connectBtnClick() {
  gameState = 'paused';
  console.log('***********in connectBtnClick');
  if (!port.opened()) {
    port.open(115200);
    gameState = 'play';
  } else {
    port.close();
  }
}

function draw() {

  background(220);
  if(gameState === "play"){

    if(port.available()){
      bird.startJump();
      console.log(port.read());
    }

    if(checkCollisions()){
      gameState = "over";
      port.write("game over\n");
      timeOverStart = millis();
      // resetGame();
      // alert("game over");
    }
    updateObstacles();
    updateBird();
    drawObstacles();
    drawBird();
  } else if(gameState === "over"){
    fill('blue');
    text('Game over, score: ' + score + '\nshake to keep playing', 50, 100);

    if(millis() - timeOverStart > timeOverDelay && port.available()){
      resetGame();
      gameState = "play";
      port.clear();
    }

    // if(!resettingGame && port.available()){
    //   // Wait for 2 seconds before drawing the first ellipse
    //   resettingGame = true;
    //   setTimeout(() => {
    //     resetGame();
    //     gameState="play";
    //     port.clear();
    //   }, 2000);
    // }
    // port.clear();
  }
  
}

// function mouseClicked(){
//   bird.startJump();
// }

function checkSerial(){

}

function resetGame(){
  bird.x = birdStart.x;
  bird.y = birdStart.y;
  obstacles=[];
  score = 0;
  port.write(String(score) + '\n');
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
    obstacles.push(new ObstaclePair((canvasWidth+(canvasWidth/numObstacles)*i),obstacleWidth,obstacleMidSpace,obstacleYLimits.minY, obstacleYLimits.maxY));
    // obstacles.push(new Obstacle((canvasWidth+((canvasWidth/numObstacles)*i)),0,50,100,canvasWidth, canvasHeight));
  }
}

function updateObstacles(){
  for(let i = 0; i < numObstacles; i++){
    obstacles[i].update();
    if(obstacles[i].x < bird.x && !obstacles[i].pastBird){
      obstacles[i].pastBird = true;
      score = score + 1;
      console.log(score);
      port.write(String(score)+'\n');
    }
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



