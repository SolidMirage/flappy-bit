class Bird{
    constructor(x,y,w,h){
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.maxJumps = 10;
        this.jumpMiniDelta = -5;
    }

    update(){
        this.jump();
        this.updateY(0.5);
    }

    startJump(){
        this.inJump = true;
        this.numJumps = 0;
    }

    jump(){
        if(this.inJump){
            this.numJumps++;
            this.updateY(this.jumpMiniDelta);
        }
        if(this.numJumps == this.maxJumps){
            this.inJump = false;
            this.numJumps = 0;
        }
    }

    // updateX(adjustment){
    //     this.x += adjustment;
    // }

    updateY(adjustment){
        this.y += adjustment
    }
    
    checkCollision(){
        return (this.y + this.h > height) || this.y <= 0;
    }

    draw(){
        fill(128,120,0);
        rect(this.x, this.y, this.w, this.h);
    }
}