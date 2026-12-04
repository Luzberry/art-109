function start() {
    let btnevent1 =false;


    this.setup = function() {
        console.log("setting up...");
    }

    this.enter = function() {
        console.log("entering main screen...");

    player.visible = false;
    body.visible = false;

    }


    this.draw = function() {
        background(0);

    btnevent1 = checkButtonPress("Start Here",width/2-115,height/2,225,50,color(0),color(255),color(255));
      if (btnevent1) {   // main or next scene
        btnevent1 = false;
         this.sceneManager.showNextScene();
      }
    }

    this.mousePressed = function() {

    }


}


function main() {

    var mx = 0;


    this.setup = function() {
        console.log("...");
    }

    this.enter = function() {
        console.log("...");

        player.visible = true;
        player.position.x = 100;
        player.position.y = height/2;

        body.visible = true;
        body.position.x = 200;
        body.position.y = height/2;

        apple.visible = true;
        apple.position.x = 300;
        apple.position.y - height/2;

        mx = 0;


    }

    this.draw = function() {
        background(255);

        walls();
        
        player.overlap(apple);
        apple.overlap(player);

        if (player.overlap(apple)) {
            console.log("next page");
            window.location.href = "page-3.html";
        }




        if (kb.presses('left'||"a")) {
            player.move(50, 'left', 20);
              mx -= 50;
        }

        if (kb.presses('right'||"d")) {
            player.move(50, 'right', 20);
              mx -= 50;
        }

        if (kb.presses('down'||'s')) {
            player.move(50,'down', 20);
              mx -= 50;
        }

        if (kb.presses('top'||'w')) {
            player.move(50,'up', 20);
              mx -= 50;
        }
    }

}

function walls () {
    push();
    color(255,0,0);
    rect(50, 100, 50);



    pop();
}



function checkButtonPress(str,bx,by,boxW,boxH,upcolor,ovcolor,dncolor) {

  let btnc = "";
  let btnstate =false;
  let c = 255;

  // Test if the cursor is over the box
  if ( mouseX > bx - boxW+50 &&
       mouseX < bx + boxW &&
       mouseY > by - boxH+40 &&
       mouseY < by + boxH) {
       overBox = true;


    if (!mouseIsPressed) {
      stroke(0);
      btnc = ovcolor;
      c = 0;
      btnstate = false;
    } else {
      console.log(str + " pressed");
      stroke(0);
      btnc = dncolor;
      btnstate = true;
    }

  } else {
    stroke(255);
    strokeWeight(5);
    btnc = upcolor;
    overBox = false;
  }

  push();
  translate(bx,by);
  fill(btnc);
  rect(0, 0, boxW, boxH); // draw the box

  fill(c);
  noStroke();
  textSize(45);
  textAlign(CENTER);
  text (str,boxW/2,38);

    pop();

    return btnstate;

}
