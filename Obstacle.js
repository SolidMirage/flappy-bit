class Obstacle{
    constructor(x,y,w,h){
        this.minY = 150;
        this.maxY = 350;
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h
        this.color = "green";
        
        // min Y: 100
        // max Y: 350
    }

    checkCollision(x,y,w,h){
        if(
            ((x > this.x && x < this.x+this.w) ||
            (x+w > this.x && x+w < this.x + this.w)) &&
            (
                (y > this.y && y < this.y + this.h) ||
                (y+h > this.y && y+h < this.y + this.h)
            )
        ){
            return true;
        }
        return false;
    }

    draw(){
        fill(this.color);
        rect(this.x, this.y, this.w, this.h);
    }
}