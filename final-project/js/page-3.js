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
        player.image = "../images/mouse.png";
        // player.layer = ;
        player.visible = false;

        finish = createSprite(0, 0);
        finish.image = "../images/email.png";
        finish.layer = 3;
        finish.visible = false;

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