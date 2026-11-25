// THE SUITCASE
// Scene 1: Click objects to pack.
// Scene 2: Use LEFT / RIGHT to walk.
// Scene 3: Unpack and arrange the room.

let scene;
let player;
let oldItems;
let cityItems;
let roomItems;

let suitcaseClosed;
let homeCaseOpen;
let selectedItem;
let gameFinished;
let girlHasSpoken = false;

let movingLeft = false;
let movingRight = false;

const outlineColor = "#59483F";
const sageColor = "#9CAF96";


// ---------- SETUP ----------

function setup() {
  createCanvas(600, 400).parent("sketch-container");
  textFont("Arial");
  textAlign(CENTER, CENTER);
  resetGame();
}

function resetGame() {
  scene = 1;
  suitcaseClosed = false;
  homeCaseOpen = false;
  selectedItem = -1;
  gameFinished = false;

  movingLeft = false;
  movingRight = false;
girlHasSpoken = false;

  player = new Traveler(465, 345);

  oldItems = [
    { name: "Photo", x: 345, y: 186, packed: false },
    { name: "Teddy", x: 210, y: 219, packed: false },
    { name: "Pillow", x: 92, y: 232, packed: false }
  ];

  cityItems = [
    new CityObject("Flower", 120, 291),
    new CityObject("Cake", 295, 230),
    new CityObject("Hat", 445, 230)
  ];

  // Different positions and angles create a loosely packed suitcase.
  roomItems = [
    {
      name: "Pillow",
      x: 0, y: 0, placed: false,
      bagX: 205, bagY: 338, tilt: -0.15
    },
    {
      name: "Photo",
      x: 0, y: 0, placed: false,
      bagX: 261, bagY: 348, tilt: 0.2
    },
    {
      name: "Cake",
      x: 0, y: 0, placed: false,
      bagX: 382, bagY: 343, tilt: -0.08
    },
    {
      name: "Teddy",
      x: 0, y: 0, placed: false,
      bagX: 231, bagY: 356, tilt: -0.22
    },
    {
      name: "Hat",
      x: 0, y: 0, placed: false,
      bagX: 337, bagY: 352, tilt: 0.18
    },
    {
      name: "Flower",
      x: 0, y: 0, placed: false,
      bagX: 294, bagY: 345, tilt: 0.7
    }
  ];
}


// ---------- MAIN LOOP ----------

function draw() {
  switch (scene) {
    case 1:
      drawOldHome();
      break;

    case 2:
      drawCity();
      break;

    case 3:
      drawNewHome();
      break;
  }
}


// ---------- SCENE 1: OLD HOME ----------

function drawOldHome() {
  background("#E8CDBA");

  // Wallpaper.
  stroke("#DFC0AC");
  strokeWeight(1);

  for (let x = 15; x < width; x += 25) {
    line(x, 0, x, 265);
  }

  drawFloor("#A77D60", "#8C644E", 265);
  drawWindow(35, 48, 145, 112, "#B7C9CB");

  // Curtains.
  noStroke();
  fill("#B87974");
  rect(23, 40, 25, 135, 5);
  rect(167, 40, 25, 135, 5);

  stroke("#805E50");
  strokeWeight(5);
  line(20, 39, 195, 39);

  // Bed frame.
  noStroke();
  fill("#8D624C");
  rect(35, 179, 16, 118, 5);
  rect(35, 259, 213, 27, 4);
  rect(43, 282, 10, 30);
  rect(228, 282, 10, 30);

  // Mattress and blanket.
  fill("#F7E9D4");
  rect(49, 205, 195, 67, 8);

  fill("#C68E8A");
  rect(135, 208, 109, 64, 6);

  stroke("#E0B1A8");
  strokeWeight(2);

  for (let x = 146; x < 240; x += 18) {
    line(x, 213, x, 268);
  }

  drawTable(285, 211, 119, 84, "#A67958");

  // Shelf and books.
  noStroke();
  fill("#A67958");
  rect(288, 108, 113, 9, 2);

  fill("#A9B39A");
  rect(300, 79, 12, 29);

  fill("#C89787");
  rect(315, 85, 11, 23);

  fill("#DBBC80");
  rect(329, 75, 13, 33);

  // Lamp.
  stroke("#85674F");
  strokeWeight(3);
  line(386, 181, 386, 210);

  noStroke();
  fill("#EBCF99");
  triangle(386, 156, 369, 184, 403, 184);

  fill("#85674F");
  ellipse(386, 209, 22, 5);

  drawDoor(518, 108, 66, 177, suitcaseClosed);

  // Objects begin on the furniture.
  for (let i = 0; i < oldItems.length; i++) {
    let item = oldItems[i];

    if (!item.packed) {
      drawObject(item.name, item.x, item.y, 0.9);
    }
  }

  // Highlight the girl before the player talks to her.
if (!girlHasSpoken) {
  noStroke();
  fill(255, 225, 140, 110);
  ellipse(player.x, player.y + 2, 80, 22);
}

player.show(false, false, false);

// Draw the invitation or dialogue.
if (!girlHasSpoken) {
  noStroke();
  fill(outlineColor);
  textSize(12);
  text("Click me", player.x, player.y - 125);
} else if (!suitcaseClosed) {
  // Speech bubble.
  noStroke();
  fill("#FFF9ED");
  rect(280, 68, 285, 76, 12);
  triangle(445, 144, 463, 144, 458, 157);

  fill(outlineColor);
  textSize(13);
  text(
    "I want to take my photo,\nteddy bear, and pillow with me.",
    422,
    106
  );
}

  if (suitcaseClosed) {
    drawClosedCase(303, 335, 0.8);
  } else {
    drawOpenCase(190, 284, 220, 102);

    if (oldItems[2].packed) {
      drawTiltedObject("Pillow", 254, 349, 0.75, -0.12);
    }

    if (oldItems[0].packed) {
      drawTiltedObject("Photo", 300, 348, 0.65, 0.18);
    }

    if (oldItems[1].packed) {
      drawTiltedObject("Teddy", 346, 351, 0.68, -0.2);
    }
  }

  if (suitcaseClosed) {
    drawHint("Click the glowing door to leave.");
  } else if (countPacked() === 3) {
    drawHint("Click the suitcase to close it.");
  } else {
    drawHint("Click objects to pack.");
  }
}


// ---------- SCENE 2: CITY ----------

function drawCity() {
  background("#DCE8E7");

  // Distant buildings.
  noStroke();
  fill("#C3D2CE");
  rect(0, 55, 68, 220);
  rect(72, 82, 91, 190);
  rect(520, 45, 80, 235);

  fill("#EAF0E8");

  for (let y = 81; y < 230; y += 35) {
    rect(15, y, 14, 20);
    rect(39, y, 14, 20);
  }

  // Pavement.
  fill("#D9CCBC");
  rect(0, 286, width, 114);

  stroke("#C0B29F");
  strokeWeight(1);
  line(0, 325, width, 325);
  line(0, 370, width, 370);

  for (let x = 0; x < width; x += 70) {
    line(x, 286, x + 30, 400);
  }

  // Bench.
  noStroke();
  fill("#A67F61");
  rect(32, 229, 124, 12, 3);
  rect(32, 247, 124, 12, 3);
  rect(28, 267, 132, 12, 3);

  fill("#625B52");
  rect(41, 279, 7, 32);
  rect(141, 279, 7, 32);

  // Grass beside the bench.
  stroke("#7C9674");
  strokeWeight(2);
  line(110, 314, 104, 297);
  line(114, 314, 119, 301);
  line(127, 315, 133, 298);

  drawShop(192, 72, 164, 214, "#D4A09A");
  drawShop(372, 72, 144, 214, "#A9B89E");

  // Cake display stand.
  noStroke();
  fill("#F7F0E6");
  ellipse(295, 253, 67, 10);
  rect(291, 256, 8, 12);
  ellipse(295, 269, 30, 5);

  // Hat display stand.
  fill("#B99B7A");
  rect(441, 246, 8, 22);
  ellipse(445, 269, 35, 6);

  drawDoor(538, 130, 49, 160, countCollected() === 3);

  player.move();

  for (let i = 0; i < cityItems.length; i++) {
    cityItems[i].show();
  }

  // Hat on head, flower in left hand, cake box in right hand.
  player.show(
    cityItems[2].collected,
    cityItems[0].collected,
    cityItems[1].collected
  );

  if (countCollected() === 3) {
    drawHint("Walk to the glowing door.");
  } else {
    drawHint("Use LEFT / RIGHT. Walk close, then click.");
  }

  if (
    countCollected() === 3 &&
    player.touches(533, 265, 60, 95)
  ) {
    scene = 3;
    homeCaseOpen = false;
    selectedItem = -1;
    movingLeft = false;
    movingRight = false;
  }
}


// ---------- SCENE 3: NEW HOME ----------

function drawNewHome() {
  background("#E7EEE7");

  drawFloor("#E8D9BE", "#CEBFA7", 249);
  drawWindow(35, 49, 139, 103, "#BEDADD");

  // Curtains.
  noStroke();
  fill("#FBF7ED");
  rect(22, 40, 20, 125, 4);
  rect(168, 40, 20, 125, 4);

  // Bed.
  fill("#B39170");
  rect(28, 181, 13, 91, 4);
  rect(28, 240, 182, 27, 4);
  rect(38, 265, 8, 20);
  rect(193, 265, 8, 20);

  fill("#FFFCF4");
  rect(41, 189, 163, 63, 8);

  fill("#ADC2AD");
  rect(122, 192, 82, 60, 6);

  stroke("#C8D7C3");
  strokeWeight(2);
  line(141, 198, 141, 246);
  line(164, 198, 164, 246);
  line(187, 198, 187, 246);

  // Table for the cake.
  drawTable(253, 206, 133, 77, "#BA9B78");

  // Shelf for the photograph.
  noStroke();
  fill("#BA9B78");
  rect(256, 140, 115, 9, 3);

  // Hat rack.
  stroke("#A78665");
  strokeWeight(6);
  line(473, 107, 473, 270);
  line(451, 132, 495, 132);
  line(451, 132, 445, 119);
  line(495, 132, 501, 119);
  line(473, 263, 452, 277);
  line(473, 263, 494, 277);

  // Side table and vase.
  noStroke();
  fill("#C3A484");
  rect(515, 216, 64, 11, 4);
  rect(523, 227, 6, 52);
  rect(566, 227, 6, 52);

  fill("#AAC9CB");
  quad(535, 183, 557, 183, 562, 215, 530, 215);

  fill("#93B5B8");
  ellipse(546, 183, 22, 6);

  // Smaller suitcase with loosely arranged objects.
  if (homeCaseOpen) {
    drawOpenCase(155, 292, 290, 98);

    for (let i = 0; i < roomItems.length; i++) {
      let item = roomItems[i];

      if (!item.placed && selectedItem !== i) {
        drawTiltedObject(
          item.name,
          item.bagX,
          item.bagY,
          0.72,
          item.tilt
        );
      }
    }

    drawButton(250, 295, 100, 20, "Close suitcase");
  } else {
    drawClosedCase(300, 340, 0.86);
  }

  // Draw placed objects over the furniture.
  for (let i = 0; i < roomItems.length; i++) {
    let item = roomItems[i];

    if (item.placed && selectedItem !== i) {
      drawObject(item.name, item.x, item.y, 0.85);
    }
  }

  if (gameFinished) {
    drawEnding();
    return;
  }

  if (!homeCaseOpen) {
    drawHint("Click the suitcase to unpack.");
  } else if (selectedItem !== -1) {
    drawHint("Click a place in the room.");
  } else if (countPlaced() === 6) {
    drawHint("Everything is home. Close your suitcase.");
  } else {
    drawHint("Choose an object from the suitcase.");
  }

  // Preview the selected object.
  if (
    selectedItem !== -1 &&
    mouseInside(20, 45, 560, 232)
  ) {
    drawObject(
      roomItems[selectedItem].name,
      constrain(mouseX, 45, 555),
      constrain(mouseY, 73, 249),
      0.85
    );
  }
}


// ---------- MOUSE CONTROLS ----------

function mousePressed() {
  switch (scene) {
    case 1: {
		// Click the girl to hear what she wants to pack.
if (
  !suitcaseClosed &&
  mouseInside(player.x - 30, player.y - 115, 60, 125)
) {
  girlHasSpoken = true;
  return;
}
      if (!suitcaseClosed) {
        for (let i = 0; i < oldItems.length; i++) {
          let item = oldItems[i];

          if (
            !item.packed &&
            mouseInside(item.x - 34, item.y - 35, 68, 70)
          ) {
            item.packed = true;
            return;
          }
        }

        if (
          countPacked() === 3 &&
          mouseInside(190, 284, 220, 102)
        ) {
          suitcaseClosed = true;
          return;
        }
      }

      if (
        suitcaseClosed &&
        mouseInside(518, 108, 66, 177)
      ) {
        scene = 2;
        player.x = 35;
        player.y = 344;
        movingLeft = false;
        movingRight = false;
      }

      break;
    }

    case 2: {
      for (let i = 0; i < cityItems.length; i++) {
        let item = cityItems[i];

        if (
          !item.collected &&
          item.isNear() &&
          mouseInside(item.x - 35, item.y - 38, 70, 76)
        ) {
          item.collected = true;
        }
      }

      break;
    }

    case 3: {
      if (gameFinished) {
        if (mouseInside(230, 211, 140, 36)) {
          resetGame();
        }
        return;
      }

      // Open the suitcase.
      if (!homeCaseOpen) {
        if (mouseInside(260, 277, 80, 112)) {
          homeCaseOpen = true;
        }
        return;
      }

      // Close the suitcase only after unpacking everything.
      if (mouseInside(250, 295, 100, 20)) {
        if (countPlaced() === 6 && selectedItem === -1) {
          homeCaseOpen = false;
          gameFinished = true;
        }
        return;
      }

      // Check the topmost object first.
      for (let i = roomItems.length - 1; i >= 0; i--) {
        let item = roomItems[i];

        if (
          !item.placed &&
          mouseInside(item.bagX - 25, item.bagY - 27, 50, 54)
        ) {
          selectedItem = i;
          return;
        }
      }

      // Place the selected object.
      if (
        selectedItem !== -1 &&
        mouseInside(20, 45, 560, 232)
      ) {
        let item = roomItems[selectedItem];

        item.x = constrain(mouseX, 45, 555);
        item.y = constrain(mouseY, 73, 249);
        item.placed = true;

        selectedItem = -1;
        return;
      }

      // Select a placed object to move it again.
      for (let i = roomItems.length - 1; i >= 0; i--) {
        let item = roomItems[i];

        if (
          item.placed &&
          mouseInside(item.x - 30, item.y - 32, 60, 64)
        ) {
          selectedItem = i;
          return;
        }
      }

      break;
    }
  }
}


// ---------- KEYBOARD CONTROLS ----------

function keyPressed() {
  if (key === "ArrowLeft") {
    movingLeft = true;
    return false;
  }

  if (key === "ArrowRight") {
    movingRight = true;
    return false;
  }
}

function keyReleased() {
  if (key === "ArrowLeft") {
    movingLeft = false;
    return false;
  }

  if (key === "ArrowRight") {
    movingRight = false;
    return false;
  }
}


// ---------- GIRL CHARACTER ----------

class Traveler {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  move() {
    if (movingLeft) {
      this.x -= 2.4;
    }

    if (movingRight) {
      this.x += 2.4;
    }

    this.x = constrain(this.x, 30, 563);
  }

  touches(x, y, w, h) {
    return (
      this.x - 18 < x + w &&
      this.x + 18 > x &&
      this.y - 105 < y + h &&
      this.y > y
    );
  }

  show(hasHat, hasFlower, hasCake) {
    push();
    translate(this.x, this.y);

    let walkOffset = 0;

    if (scene === 2 && (movingLeft || movingRight)) {
      walkOffset = sin(frameCount * 0.16) * 3;
    }

    // Ground shadow.
    noStroke();
    fill(0, 0, 0, 18);
    ellipse(0, 4, 47, 9);

    // Shoulder-length back hair.
    fill("#594338");
    beginShape();
    vertex(-23, -83);
    curveSegment(-25, -121, 24, -121, 24, -83);
    curveSegment(24, -62, 27, -53, 22, -45);
    curveSegment(12, -40, -13, -40, -24, -46);
    curveSegment(-28, -56, -23, -69, -23, -83);
    endShape(CLOSE);

    // Legs.
    stroke("#E3BFA5");
    strokeWeight(7);
    line(-8, -27, -8 + walkOffset, -7);
    line(8, -27, 8 - walkOffset, -7);

    // Socks.
    stroke("#FFFAED");
    strokeWeight(8);
    line(-8 + walkOffset, -10, -8 + walkOffset, -4);
    line(8 - walkOffset, -10, 8 - walkOffset, -4);

    // Shoes.
    noStroke();
    fill("#795A48");
    ellipse(-11 + walkOffset, -1, 18, 8);
    ellipse(11 - walkOffset, -1, 18, 8);

    // A-line dress.
    fill("#B6BCA3");
    beginShape();
    vertex(-13, -69);
    vertex(13, -69);
    curveSegment(16, -51, 19, -37, 23, -25);
    curveSegment(10, -20, -11, -20, -23, -25);
    curveSegment(-18, -39, -15, -54, -13, -69);
    endShape(CLOSE);

    // Blouse and sleeves.
    fill("#FFF6E8");
    rect(-14, -70, 28, 23, 7);
    ellipse(-16, -60, 12, 20);
    ellipse(16, -60, 12, 20);

    // Collar.
    fill("#E7CEB7");
    triangle(-8, -70, 0, -64, -1, -72);
    triangle(8, -70, 0, -64, 1, -72);

    // Waistband.
    fill("#8E9C85");
    rect(-15, -47, 30, 4, 2);

    // Dress seams.
    stroke("#9AA68F");
    strokeWeight(1);
    line(-7, -40, -11, -26);
    line(7, -40, 11, -26);

    // Arms.
    stroke("#E7C3A8");
    strokeWeight(6);

    if (hasFlower) {
      line(-18, -53, -28, -43);
    } else {
      line(-18, -53, -21, -35);
    }

    if (hasCake) {
      line(18, -53, 29, -44);
    } else {
      line(18, -53, 21, -35);
    }

    // Neck.
    noStroke();
    fill("#E7C3A8");
    rect(-5, -76, 10, 10, 3);

    // Ears and face.
    ellipse(-17, -86, 6, 10);
    ellipse(17, -86, 6, 10);

    fill("#F0D0B6");
    ellipse(0, -87, 35, 42);

    // Long side hair without bangs.
    fill("#594338");

    beginShape();
    vertex(-7, -108);
    curveSegment(-21, -108, -24, -94, -22, -79);
    curveSegment(-21, -66, -25, -56, -19, -49);
    vertex(-13, -51);
    curveSegment(-16, -68, -17, -88, -14, -98);
    curveSegment(-12, -103, -9, -106, -7, -108);
    endShape(CLOSE);

    beginShape();
    vertex(6, -108);
    curveSegment(20, -109, 24, -94, 22, -79);
    curveSegment(21, -66, 25, -56, 19, -49);
    vertex(13, -51);
    curveSegment(16, -68, 17, -88, 14, -98);
    curveSegment(12, -104, 9, -106, 6, -108);
    endShape(CLOSE);

    // Hair strands.
    noFill();
    stroke("#83634D");
    strokeWeight(1);
    bezier(-16, -100, -22, -84, -18, -65, -20, -55);
    bezier(16, -100, 22, -84, 18, -65, 20, -55);
	  
	  // Rounded bangs that blend into the side hair.
noStroke();
fill("#594338");
arc(0, -94, 38, 29, PI, TWO_PI, CHORD);
	  
    // Eyes.
    noStroke();
    fill("#51423A");
    ellipse(-6, -86, 3, 4);
    ellipse(6, -86, 3, 4);

    fill("#FFFDF7");
    circle(-6.5, -87, 1);
    circle(5.5, -87, 1);

    // Cheeks.
    fill("#E7AEA1");
    ellipse(-10, -79, 7, 4);
    ellipse(10, -79, 7, 4);

    // Smile.
    noFill();
    stroke("#A07565");
    strokeWeight(1);
    arc(0, -77, 7, 4, 0, PI);

    // Wear the hat.
    if (hasHat) {
      drawObject("Hat", 0, -111, 0.83);
    }

    // Hold the flower in the left hand.
    if (hasFlower) {
      drawTiltedObject("Flower", -31, -56, 0.6, -0.18);

      noStroke();
      fill("#E7C3A8");
      ellipse(-28, -43, 7, 6);
    }

    // Hold the cake box in the right hand.
    if (hasCake) {
      drawObject("Cake", 37, -34, 0.6);

      noStroke();
      fill("#E7C3A8");
      ellipse(28, -44, 7, 6);
    }

    pop();
  }
}


// ---------- CITY OBJECT CLASS ----------

class CityObject {
  constructor(name, x, y) {
    this.name = name;
    this.x = x;
    this.y = y;
    this.collected = false;
  }

  isNear() {
    return player.touches(this.x - 45, 255, 90, 100);
  }

  show() {
    if (this.collected) {
      return;
    }

    if (this.isNear()) {
      noStroke();
      fill(255, 246, 212, 120);
      ellipse(this.x, this.y, 62, 63);
    }

    if (this.name === "Cake") {
      drawCakeSlice(this.x, this.y, 0.9);
    } else {
      drawObject(this.name, this.x, this.y, 0.9);
    }
  }
}


// ---------- OBJECT DRAWINGS ----------

function drawTiltedObject(name, x, y, objectScale, tilt) {
  push();
  translate(x, y);
  rotate(tilt);
  drawObject(name, 0, 0, objectScale);
  pop();
}

function drawObject(name, x, y, objectScale) {
  push();
  translate(x, y);
  scale(objectScale);
  noStroke();

  switch (name) {
    case "Photo":
      fill("#A67B56");
      rect(-23, -29, 46, 57, 3);

      fill("#FFF5DF");
      rect(-18, -24, 36, 47);

      fill("#BED4D0");
      rect(-14, -20, 28, 35);

      fill("#A7AD91");
      ellipse(-6, 10, 17, 20);

      fill("#C69387");
      ellipse(8, 10, 17, 20);

      fill("#E9C4A6");
      circle(-6, -3, 12);
      circle(8, -3, 12);

      fill("#695044");
      arc(-6, -5, 13, 12, PI, TWO_PI);
      arc(8, -5, 13, 12, PI, TWO_PI);
      break;

    case "Teddy":
      // Ears.
      fill("#B58A65");
      circle(-15, -22, 17);
      circle(15, -22, 17);

      fill("#D8B494");
      circle(-15, -22, 9);
      circle(15, -22, 9);

      // Body and limbs.
      fill("#B58A65");
      ellipse(0, 11, 35, 38);
      ellipse(-19, 6, 14, 25);
      ellipse(19, 6, 14, 25);
      ellipse(-12, 28, 19, 14);
      ellipse(12, 28, 19, 14);
      circle(0, -12, 39);

      fill("#E0BE9B");
      ellipse(0, 12, 23, 26);
      ellipse(0, -5, 21, 15);

      fill("#514238");
      circle(-7, -15, 3);
      circle(7, -15, 3);
      ellipse(0, -7, 6, 4);

      stroke("#514238");
      strokeWeight(1);
      line(0, -5, 0, -1);

      // Bow.
      noStroke();
      fill("#A76F69");
      triangle(0, 7, -11, 1, -11, 12);
      triangle(0, 7, 11, 1, 11, 12);
      circle(0, 7, 5);
      break;

    case "Pillow":
		  // Rotate the pillow by 90 degrees.
  rotate(HALF_PI);
      // Soft blue pillow.
      stroke("#8FAAB8");
      strokeWeight(1.2);
      fill("#C5DAE4");

      beginShape();
      vertex(-32, -18);
      curveSegment(-15, -24, 15, -24, 32, -18);
      curveSegment(29, -7, 29, 7, 32, 18);
      curveSegment(14, 24, -14, 24, -32, 18);
      curveSegment(-29, 7, -29, -7, -32, -18);
      endShape(CLOSE);

      // Soft center.
      noStroke();
      fill("#DCEAF0");
      ellipse(0, -2, 43, 25);

      // Corner creases.
      stroke("#9EB8C5");
      strokeWeight(1);
      line(-29, -15, -22, -10);
      line(29, -15, 22, -10);
      line(-29, 15, -22, 10);
      line(29, 15, 22, 10);
      break;

    case "Flower":
      stroke("#81976D");
      strokeWeight(3);
      line(0, 29, 0, -14);

      noStroke();
      fill("#9AAD7E");
      ellipse(-7, 12, 16, 7);
      ellipse(7, 3, 16, 7);

      drawFlowerHead(0, -17, "#DCA4A0", 1);
      break;

    case "Cake":
      // Takeaway cake box.
      fill("#EBCBB6");
      rect(-28, -15, 56, 39, 4);

      fill("#FFF1DF");
      rect(-30, -20, 60, 10, 3);

      // Ribbon.
      fill("#BB8C89");
      rect(-4, -20, 8, 44);

      noFill();
      stroke("#BB8C89");
      strokeWeight(3);
      ellipse(-7, -24, 15, 8);
      ellipse(7, -24, 15, 8);

      noStroke();
      fill("#FFF8ED");
      rect(8, -2, 14, 12, 2);
      break;

    case "Hat":
      fill("#D9BB80");
      rect(-19, -21, 38, 31, 12);
      ellipse(0, 11, 66, 16);

      fill("#A77C65");
      rect(-19, -1, 38, 8);

      stroke("#E9D09F");
      strokeWeight(1);
      line(-13, -15, -13, -5);
      line(-7, -17, -7, -5);
      break;
  }

  pop();
}

function drawFlowerHead(x, y, flowerColor, flowerScale) {
  push();
  translate(x, y);
  scale(flowerScale);
  noStroke();

  fill(flowerColor);
  circle(-7, 0, 14);
  circle(7, 0, 14);
  circle(0, -7, 14);
  circle(0, 7, 14);

  fill("#F9E7AE");
  circle(0, 0, 8);

  pop();
}

function drawCakeSlice(x, y, objectScale) {
  push();
  translate(x, y);
  scale(objectScale);
  noStroke();

  fill("#D0A277");
  rect(-24, -9, 48, 32, 3);

  fill("#FAE4BC");
  rect(-24, -5, 48, 9);

  fill("#D69B9A");
  rect(-24, 8, 48, 6);

  fill("#FFF9ED");
  rect(-25, -15, 50, 12, 5);

  fill("#C36D68");
  ellipse(0, -23, 14, 17);

  fill("#82936C");
  triangle(-7, -30, 7, -30, 0, -23);

  pop();
}


// ---------- SUITCASES ----------

function drawOpenCase(x, y, w, h) {
  push();

  noStroke();
  fill(0, 0, 0, 18);
  ellipse(x + w / 2, y + h - 2, w + 15, 20);

  // Both halves lie flat.
  stroke("#8F6E50");
  strokeWeight(2);
  fill("#BE946D");
  rect(x, y, w, h, 10);

  fill("#E8D3B4");
  rect(x + 8, y + 8, w - 16, h - 16, 6);

  // Hinge and lining.
  stroke("#AF8A63");
  line(x + 8, y + h * 0.3, x + w - 8, y + h * 0.3);

  stroke("#CCB18C");
  line(x + 18, y + 15, x + w - 18, y + 15);

  noFill();
  stroke("#805F45");
  strokeWeight(4);
  rect(x + w / 2 - 19, y + h - 3, 38, 8, 3);

  pop();
}

function drawClosedCase(x, y, objectScale) {
  push();
  translate(x, y);
  scale(objectScale);

  // Wheels.
  noStroke();
  fill("#63554A");
  ellipse(-25, 43, 12, 15);
  ellipse(25, 43, 12, 15);

  // Extended handle.
  noFill();
  stroke("#8E8C81");
  strokeWeight(4);
  rect(-18, -66, 36, 29, 4);

  stroke("#695A4B");
  line(-16, -66, 16, -66);

  // Case.
  stroke("#89694D");
  strokeWeight(2);
  fill("#C29A72");
  rect(-39, -40, 78, 81, 10);

  stroke("#AD835E");
  line(-23, -27, -23, 28);
  line(-8, -27, -8, 28);
  line(8, -27, 8, 28);
  line(23, -27, 23, 28);

  // Luggage tag.
  noStroke();
  fill("#F2DFC0");
  rect(21, -32, 12, 20, 2);

  pop();
}


// ---------- ENVIRONMENT ----------

function drawFloor(baseColor, lineColor, floorY) {
  noStroke();
  fill(baseColor);
  rect(0, floorY, width, height - floorY);

  stroke(lineColor);
  strokeWeight(1);

  for (let y = floorY; y < height; y += 35) {
    line(0, y, width, y);
  }

  for (let x = 0; x < width; x += 80) {
    line(x, floorY, x + 40, height);
  }

  noStroke();
  fill("#D4BBA1");
  rect(0, floorY - 6, width, 6);
}

function drawWindow(x, y, w, h, glassColor) {
  noStroke();
  fill(glassColor);
  rect(x, y, w, h);

  fill("#FAE6AE");
  circle(x + w * 0.77, y + 25, 24);

  fill("#A6BAB0");
  rect(x + 5, y + h - 31, 31, 31);
  rect(x + 43, y + h - 44, 31, 44);
  rect(x + 82, y + h - 24, 38, 24);

  noFill();
  stroke("#FFF9EB");
  strokeWeight(6);
  rect(x, y, w, h);
  line(x + w / 2, y, x + w / 2, y + h);
  line(x, y + h / 2, x + w, y + h / 2);
}

function drawTable(x, y, w, h, woodColor) {
  noStroke();
  fill(woodColor);
  rect(x, y, w, 12, 3);
  rect(x + 8, y + 12, 8, h - 12);
  rect(x + w - 16, y + 12, 8, h - 12);

  fill("#D7B99A");
  rect(x + 20, y + 12, w - 40, 23, 3);

  fill(outlineColor);
  circle(x + w / 2, y + 23, 4);
}

function drawShop(x, y, w, h, awningColor) {
  noStroke();
  fill("#F3E7D6");
  rect(x, y, w, h);

  fill("#A98B6D");
  rect(x + 12, y + 43, w - 24, h - 55);

  fill("#D9E6E2");
  rect(x + 18, y + 49, w - 36, h - 67);

  // Striped awning.
  for (let i = 0; i < 8; i++) {
    if (i % 2 === 0) {
      fill(awningColor);
    } else {
      fill("#FFF8EA");
    }

    rect(x + i * w / 8, y + 20, w / 8, 37, 4);
  }

  // Display shelves.
  fill("#B2977B");
  rect(x + 19, y + h - 18, w - 38, 7);
  rect(x + 19, y + 104, w - 38, 6);

  fill("#E7C9A7");
  rect(x + 32, y + 83, 21, 20, 4);

  fill("#C6B89D");
  rect(x + 66, y + 88, 18, 15, 3);

  // Glass reflection.
  stroke(255, 255, 255, 140);
  strokeWeight(2);
  line(x + 27, y + 65, x + 46, y + 83);
}

function drawDoor(x, y, w, h, glowing) {
  noStroke();

  if (glowing) {
    fill(249, 222, 146, 90);
    rect(x - 10, y - 10, w + 20, h + 20, 10);

    fill("#F1D58C");
    rect(x - 4, y - 4, w + 8, h + 8, 5);
  }

  fill("#AC8970");
  rect(x, y, w, h, 3);

  noFill();
  stroke("#80634E");
  strokeWeight(1.5);
  rect(x + 7, y + 9, w - 14, h - 18);

  noStroke();
  fill("#EBCB85");
  circle(x + w - 12, y + h / 2, 6);
}


// ---------- TEXT AND ENDING ----------

function drawHint(words) {
  textSize(12);

  let hintWidth = textWidth(words) + 28;

  noStroke();
  fill(255, 249, 237, 225);
  rect(
    width / 2 - hintWidth / 2,
    10,
    hintWidth,
    27,
    13
  );

  fill(outlineColor);
  text(words, width / 2, 24);
}

function drawButton(x, y, w, h, words) {
  noStroke();
  fill("#F7ECD8");
  rect(x, y, w, h, 6);

  fill(outlineColor);
  textSize(11);
  text(words, x + w / 2, y + h / 2);
}

function drawEnding() {
  // No white panel and no subtitle.
  push();

  textSize(25);
  textStyle(BOLD);

  // A light text outline improves readability.
  stroke("#FFF8EB");
  strokeWeight(4);
  fill("#627E6B");
  text("Welcome to your new beginning.", 300, 175);

  noStroke();
  textStyle(NORMAL);

  fill(sageColor);
  rect(230, 211, 140, 36, 8);

  fill("#344B3F");
  textSize(13);
  text("Play Again", 300, 229);

  pop();
}


// ---------- COUNTERS ----------

function countPacked() {
  let total = 0;

  for (let i = 0; i < oldItems.length; i++) {
    if (oldItems[i].packed) {
      total++;
    }
  }

  return total;
}

function countCollected() {
  let total = 0;

  for (let i = 0; i < cityItems.length; i++) {
    if (cityItems[i].collected) {
      total++;
    }
  }

  return total;
}

function countPlaced() {
  let total = 0;

  for (let i = 0; i < roomItems.length; i++) {
    if (roomItems[i].placed) {
      total++;
    }
  }

  return total;
}


// ---------- MOUSE DETECTION ----------

function mouseInside(x, y, w, h) {
  return (
    mouseX >= x &&
    mouseX <= x + w &&
    mouseY >= y &&
    mouseY <= y + h
  );
}


// ---------- P5.JS 2.X CURVE HELPER ----------

// Each cubic curve uses three separate bezierVertex calls.
// Keep the bezierVertex names inside this function unchanged.

function curveSegment(x1, y1, x2, y2, x3, y3) {
  bezierVertex(x1, y1);
  bezierVertex(x2, y2);
  bezierVertex(x3, y3);
}