class ObstaclePair{
    constructor(x,w,midSpace,minY, maxY){
        this.x = x;
        this.minY = minY;
        this.maxY = maxY;
        this.y = random(this.minY, this.maxY);
        this.midSpace = midSpace;
        this.obstacleTop = new Obstacle(x,0,w,this.y-midSpace);
        this.obstacleBot = new Obstacle(x,this.y,w,height-this.y);
        this.pastBird = false;
    }

    checkCollision(x,y,w,h){
        return this.obstacleBot.checkCollision(x,y,w,h) || this.obstacleTop.checkCollision(x,y,w,h);
    }

    update(){
        this.x = this.x-1;
        this.obstacleTop.x = this.x;
        this.obstacleBot.x = this.x;
        if(this.x < 0){
            this.pastBird = false;
            this.x = width;
            this.y = random(this.minY,this.maxY);
            this.obstacleTop.x = this.x;
            this.obstacleTop.h = this.y - this.midSpace;

            this.obstacleBot.x = this.x;
            this.obstacleBot.y = this.y;
            this.obstacleBot.h = height-this.y;
        }
    }

    draw(){
        this.obstacleTop.draw();
        this.obstacleBot.draw();
    }
}