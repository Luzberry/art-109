let bitMouse, bitEmail;

var mgr;
var player;
var finish;

function preload() {
    bitMouse = loadImage("../images/mouse.png");
    bitEmail = loadImage("../images/email.png");
}

function setup() {
    createCanvas(1200, 800);
    gridSize = 100;

        mgr = new SceneManager();

        player = createSprite(0, 0);
        player.image = "../images/snake-head.png";
        player.layer = 3;
        player.visible = false;

        body = createSprite(0,0);
        body.image = "../images/snake-body.png"
        body.layer = 4;
        body.visible = false;

        apple = createSprite(0, 0);
        apple.image = "../images/apple.png";
        apple.layer = 1;
        apple.visible = false;

        mgr.addScene (start);
        mgr.addScene (main);

        mgr.showNextScene();

}

function draw() {
    mgr.draw();
}

function mousePressed() {
    mgr.mousePressed();
}

function keyPressed () {
    mgr.keyPressed ();
}