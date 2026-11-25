// The Letter Traveler
/*
The Letter Traveler is a creature that moves slowly between gardens in different times. 
Its worn green head hears the feelings hidden inside every animal. 
As it travels, it collects small memories and the sounds of wind, rain, and birds. 
Its ribbons move with the melodies it carries. 
When someone posts a letter, 
the traveler turns their feelings into music and sends it to someone in another time. 
At night, it plays a quiet song for the garden, 
carrying a little of Milo's belief that even an ordinary day deserves celebration.
*/
// the sketches and reflection are in the file

function setup() {
  createCanvas(400, 600).parent("sketch-container");
}

function draw() {
  background(250, 247, 235);
  drawLowerBody(200, 380);
  drawUpperBody(200, 200);
  drawHead(200, 0);
}

// head
function drawHead(x, y) {
  stroke(55, 75, 65);
  strokeWeight(2);

  // neck
  fill(175, 175, 150);
  rect(x - 20, y + 170, 40, 30);

  // headbox
  fill(100, 155, 140);
  rect(x - 90, y + 70, 180, 100, 5);

  // top quad
  fill(80, 130, 115);
  quad(
    x - 110, y + 70,
    x - 75, y + 30,
    x + 75, y + 30,
    x + 110, y + 70
  );

  // eyes part
  noStroke();
  fill(35, 50, 45);
  rect(x - 65, y + 95, 130, 15, 5);

  // decoration
  fill(250, 225, 165);
  rect(x - 70, y + 125, 28, 32);

  fill(220, 150, 110);
  rect(x - 65, y + 130, 18, 22);

  stroke(55, 75, 65);
  strokeWeight(2);
  line(x + 35, y + 32, x + 48, y + 44);
  line(x + 48, y + 44, x + 43, y + 56);
  line(x + 43, y + 56, x + 57, y + 68);

  noStroke();
  fill(240, 205, 140);
  rect(x + 35, y + 47, 23, 8);
}

// upperbody
function drawUpperBody(x, y) {
  stroke(120, 115, 145);
  strokeWeight(2);

  // dress
  fill(185, 185, 205);
  quad(
    x - 35, y,
    x + 35, y,
    x + 100, y + 190,
    x - 100, y + 190
  );

  noStroke();
  fill(215, 215, 230);
  triangle(
    x, y + 25,
    x - 45, y + 185,
    x + 45, y + 185
  );
// ribbon left
  fill(170, 155, 200);
  quad(
    x - 30, y + 20,
    x - 45, y + 25,
    x - 125, y + 135,
    x - 105, y + 140
  );
// ribbon right
  quad(
    x + 30, y + 20,
    x + 45, y + 25,
    x + 125, y + 135,
    x + 105, y + 140
  );

 //bowknot
  fill(155, 140, 190);
  triangle(
    x, y + 20,
    x - 45, y + 3,
    x - 40, y + 45
  );

  triangle(
    x, y + 20,
    x + 45, y + 3,
    x + 40, y + 45
  );

  fill(190, 175, 215);
  circle(x, y + 20, 20);

}

// Lowerbody
function drawLowerBody(x, y) {
  stroke(75, 125, 95);
  strokeWeight(2);

  // body part
  fill(155, 210, 160);
  rect(x - 50, y, 100, 95, 15);

  // tail
  triangle(
    x + 60, y + 90,
    x + 145, y + 175,
    x + 25, y + 145
  );

  // legs
  rect(x - 60, y + 90, 35, 70, 12);
  rect(x + 5, y + 90, 35, 70, 12);

  // feet
  ellipse(x - 55, y + 165, 65, 22);
  ellipse(x + 20, y + 165, 65, 22);

  // belly
  fill(165, 220, 170);
  ellipse(x, y + 90, 150, 85);
}