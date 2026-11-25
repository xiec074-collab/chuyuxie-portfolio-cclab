// A Heart in Changing Surroundings
/* 
The color of that pink heart stays the same.
The background changes from black to white.
When audiences see the pink heart, 
it seems like the heart's color changes with the background, creating an illusion.
I got inspiration from an observation that
colors we wear can make our skin appear brighter or darker
even though my actual skin tone stays the same.
*/
//The sketches and reflection are in the File
let bglight = 0;
let gettingBrighter = true;

function setup() {
  createCanvas(600, 600).parent("sketch-container");
}

function draw() {
  background(bglight);

  // background change 
  if (gettingBrighter === true) {
    bglight = bglight + 0.8;

    if (bglight >= 255) {
      bglight = 255;
      gettingBrighter = false;
    }

  } else {
    bglight = bglight - 0.8;

    if (bglight <= 0) {
      bglight = 0;
      gettingBrighter = true;
    }
  }


  stroke(125);
  strokeWeight(1);


  // creat the grid
  for (let row = 0; row < 15; row++) {
    for (let col = 0; col < 15; col++) {

      let x = col * 40;
      let y = row * 40;

      let isHeart = false;

      // first line of heart
      if (row === 3) {
        if (
          (col >= 4 && col <= 5) ||
          (col >= 9 && col <= 10)
        ) {
          isHeart = true;
        }

      // second line of heart
      } else if (row === 4) {
        if (
          (col >= 3 && col <= 6) ||
          (col >= 8 && col <= 11)
        ) {
          isHeart = true;
        }

      // third line of heart
      } else if (row === 5 || row === 6) {
        if (col >= 3 && col <= 11) {
          isHeart = true;
        }

      // rest lines
      } else if (row === 7) {
        if (col >= 4 && col <= 10) {
          isHeart = true;
        }

      } else if (row === 8) {
        if (col >= 5 && col <= 9) {
          isHeart = true;
        }

      } else if (row === 9) {
        if (col >= 6 && col <= 8) {
          isHeart = true;
        }

      // the lowest point of heart
      } else if (row === 10 && col === 7) {
        isHeart = true;
      }


      // pink color for heart
      // brightness for rest grids
      if (isHeart === true) {
        fill(220, 110, 150);
      } else {
        fill(bglight);
      }

      rect(x, y, 40, 40);
    }
  }
}