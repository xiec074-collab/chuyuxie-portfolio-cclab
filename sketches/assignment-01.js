function setup() {
  createCanvas(400, 400).parent("sketch-container");
}

function draw() {
  // Night sky part 
  background(19, 28, 47);
  noStroke();
  
	// clouds
  fill(35, 41, 56);
  ellipse(35, 50, 130, 55);
  ellipse(105, 40, 130, 65);
  ellipse(185, 57, 150, 55);
  ellipse(275, 35, 140, 65);
  ellipse(365, 55, 145, 60);

  // ground
  fill(36, 45, 53);
  rect(0, 280, 400, 120);

  // Background trees
  push();
  translate(50, 150);

  fill(28, 31, 35);
  rect(-7, 20, 14, 120);

  fill(20, 43, 42);
  ellipse(0, 0, 65, 90);
  ellipse(-20, 35, 60, 75);
  ellipse(20, 30, 55, 80);
  pop();

  push();
  translate(120, 170);

  fill(28, 31, 35);
  rect(-6, 20, 12, 100);

  fill(23, 47, 44);
  ellipse(0, 0, 60, 80);
  ellipse(-18, 30, 50, 65);
  ellipse(18, 28, 50, 70);
  pop();

  push();
  translate(365, 150);

  fill(28, 31, 35);
  rect(-7, 20, 14, 125);

  fill(20, 43, 42);
  ellipse(0, 0, 70, 95);
  ellipse(-20, 35, 55, 75);
  ellipse(20, 30, 55, 80);
  pop();

  // 5. Bushes
  fill(28, 55, 48);
  ellipse(15, 273, 75, 40);
  ellipse(60, 268, 70, 50);
  ellipse(105, 278, 80, 35);
  ellipse(350, 273, 80, 45);
  ellipse(395, 270, 65, 50);

  // 6. Lamp light and ground reflection
  push();
  blendMode(SCREEN);
  noStroke();

  // One soft glow
  fill(255, 220, 135, 25);
  ellipse(310, 132, 60, 60);
  ellipse(310, 132, 80, 80);

  // Light beam
  fill(255, 220, 135, 35);
  triangle(310, 132, 100, 330, 380, 330);
  
  // Small reflection of the lamp light
  fill(255, 220, 135, 25);
  ellipse(245, 330, 55, 9);
  ellipse(315, 340, 45, 8);
  ellipse(195, 353, 40, 7);
  ellipse(275, 367, 60, 10);
  ellipse(275, 367, 30, 5);
  ellipse(40, 367, 60, 10);
  ellipse(40, 367, 30, 5);
  ellipse(85, 340, 35, 6);
  pop();

  // Bench
  push();
  translate(105, 228);
  noStroke();

  // Back supports
  fill(28, 31, 34);
  rect(10, 0, 7, 70);
  rect(163, 0, 7, 70);

  // Wooden backrest
  fill(117, 91, 65);
  rect(0, 5, 180, 12);
  rect(0, 22, 180, 12);

  // Seat
  fill(143, 113, 76);
  rect(-5, 44, 190, 13);

  // Legs
  fill(28, 31, 34);
  rect(10, 57, 9, 35);
  rect(161, 57, 9, 35);

  // Seat highlight
  fill(184, 153, 103);
  rect(-5, 44, 190, 3);
  pop();

  // Street lamp
  push();
  translate(310, 110);
  noStroke();

  // Pole and base
  fill(17, 23, 30);
  rect(-4, 45, 8, 164);
  rect(-13, 203, 26, 8);

  // Lantern frame
  rect(-15, 8, 30, 37);

  // Glowing glass
  fill(255, 227, 155);
  rect(-10, 13, 20, 27);

  // Roof and central bar
  fill(17, 23, 30);
  triangle(-20, 8, 0, -5, 20, 8);
  rect(-2, 10, 4, 33);
  pop();

  // Rain
  push();
  translate(200, 200);
  rotate(0.15);

  stroke(166, 191, 214, 150);
  strokeWeight(1);

  // Upper area
  line(-150, -155, -150, -135);
  line(-45, -170, -45, -150);
  line(60, -140, 60, -120);
  line(150, -160, 150, -140);

  // Middle area
  line(-165, -35, -165, -15);
  line(-70, 5, -70, 25);
  line(35, -30, 35, -10);
  line(155, 15, 155, 35);

  // Lower area
  line(-145, 120, -145, 140);
  line(-40, 155, -40, 175);
  line(60, 115, 60, 135);
  line(155, 160, 155, 180);
  pop();
}