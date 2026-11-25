// A moon in the center
// mousex/y increase, moon face increases
//press mouse change the eye size
// press R change face size
// hat color change
// press background, stars appear
// reflection & sketch are in the file

let faceWidth = 100;
let faceHeight = 192;
let eyeSize = 20;
let randomPose = false;
let eyeWidth;
let eyeHeight;
let eyeSpace;
let eyeY;
let hatWidth;
let hatHeight;
let hatY;
let hatRed;
let hatGreen;
let hatBlue;

function setup() {
  createCanvas(400, 400).parent("sketch-container");
  rectMode(CENTER);
}

function draw() {
  background(12, 23, 57);
  noStroke();

  // stars
  if (mouseIsPressed) {
    fill(255, 241, 160);
    quad(48, 48, 58, 64, 48, 80, 38, 64);
    quad(168, 30, 174, 40, 168, 50, 162, 40);
    quad(322, 45, 334, 64, 322, 83, 310, 64);
    quad(355, 162, 363, 175, 355, 188, 347, 175);
    quad(330, 293, 340, 310, 330, 327, 320, 310);
    quad(180, 348, 187, 360, 180, 372, 173, 360);
    quad(45, 266, 57, 285, 45, 304, 33, 285);
    quad(44, 161, 50, 170, 44, 179, 38, 170);
    quad(95, 357, 100, 365, 95, 373, 90, 365);
    quad(365, 235, 371, 245, 365, 255, 359, 245);
  }

  //face size change
  if (!randomPose) {
    faceWidth = map(mouseX, 0, 400, 100, 280, true);
    faceHeight = map(mouseY, 0, 400, 100, 225, true);
  }

  // moon position
  fill(255, 218, 78);
  ellipse(200, 230, faceWidth, faceHeight);

  // facial features
  eyeWidth = eyeSize * faceWidth / 192;
  eyeHeight = eyeSize * faceHeight / 192;
  eyeSpace = faceWidth * 0.18;
  eyeY = 230 - faceHeight * 0.1;

  // eye part
  fill(255, 253, 236);
  ellipse(200 - eyeSpace, eyeY, eyeWidth, eyeHeight);
  ellipse(200 + eyeSpace, eyeY, eyeWidth, eyeHeight);

  fill(24, 30, 60);
  ellipse(200 - eyeSpace, eyeY, eyeWidth * 0.5, eyeHeight * 0.6);
  ellipse(200 + eyeSpace, eyeY, eyeWidth * 0.5, eyeHeight * 0.6);

  fill(255);
  ellipse(200 - eyeSpace - eyeWidth * 0.1, eyeY - eyeHeight * 0.15, eyeWidth * 0.2, eyeHeight * 0.17);
  ellipse(200 + eyeSpace - eyeWidth * 0.1, eyeY - eyeHeight * 0.15, eyeWidth * 0.2, eyeHeight * 0.17);

  // mouth
  noFill();
  stroke(112, 73, 34);
  strokeWeight(2.5);
  arc(200, 230 + faceHeight * 0.12, faceWidth * 0.17, faceHeight * 0.2, 0, PI);

  // hat part
  hatWidth = faceWidth * 0.55;
  hatHeight = faceHeight * 0.3;
  hatY = 230 - faceHeight * 0.48;
  noStroke();

  // hat color changes
  hatRed = map(mouseY, 0, 400, 150, 120, true);
  hatGreen = map(mouseY, 0, 400, 130, 150, true);
  hatBlue = map(mouseY, 0, 400, 200, 220, true);
  fill(hatRed, hatGreen, hatBlue);
  triangle(200 - hatWidth / 2, hatY,
           200 + hatWidth / 2, hatY,
           200 + hatWidth * 0.3, hatY - hatHeight);

  // rest of hat
  fill(255, 250, 239);
  rect(200, hatY, hatWidth, faceHeight * 0.12, 10);

  ellipse(200 + hatWidth * 0.3, hatY - hatHeight,
          faceWidth * 0.115, faceHeight * 0.115);
}

  // eyes size change
function mousePressed() {
  eyeSize = random(20, 40);

  
}

// R changes face size within the same minimum and maximum.
function keyPressed() {
  if (key === 'R') {
    faceWidth = random(100, 280);
    faceHeight = random(100, 225);
    randomPose = true;
  }
}

// return to mouse press 
function mouseMoved() {
  randomPose = false;
}
