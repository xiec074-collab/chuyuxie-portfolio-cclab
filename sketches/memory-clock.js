// Memory Clock
/* I got the inspiration from the Movie called <Inside Out>.
In that movie, the main character has a memory storage in her brain, 
and every individual ball represents a period of memory. 
Different colors mean different emotions. 
So in my project,
Each second, a new ball represents a memory.
Each minute, a white rectangle covers older memories.
Each hour, a pink diamond represents a special memory.
As time goes by, older memories fade and are overlapped by newer ones.
*/
// Reflection and sketch are in the FILES. Please check them there!
let memories = [];

let lastSecond;
let lastMinute;
let lastHour;

function setup() {
  createCanvas(600, 600).parent("sketch-container");

  lastSecond = second();
  lastMinute = minute();
  lastHour = hour();
}

function draw() {
  background(255, 250, 225);

  let s = second();
  let m = minute();
  let h = hour();

  // random ball represents a second
  if (s !== lastSecond) {
    memories.push({
      type: "ball",
      x: random(50, 550),
      y: random(50, 550),
      size: random(15, 50),
      emotion: floor(random(5)),
      born: millis()
    });

    lastSecond = s;
  }

  // random rect represent a minute
  if (m !== lastMinute) {
    let rectWidth = random(100, 250);
    let rectHeight = random(80, 200);

    memories.push({
      type: "cover",
      x: random(0, width - rectWidth),
      y: random(0, height - rectHeight),
      w: rectWidth,
      h: rectHeight
    });

    lastMinute = m;
  }

  // pink quad represents an hour
  if (h !== lastHour) {
    memories.push({
      type: "quad",
      x: random(60, 540),
      y: random(60, 540),
      size: random(40, 80),
      born: millis()
    });

    lastHour = h;
  }

  noStroke();

  for (let i = 0; i < memories.length; i++) {
    let item = memories[i];

    // rect covers several balls
    if (item.type === "cover") {
      fill(255, 255, 255, 210);
      rect(item.x, item.y, item.w, item.h);

    } else {
      // balls and quad fade gradually
      let age = millis() - item.born;
      let opacity = map(age, 0, 180000, 210, 40, true);

      if (item.type === "ball") {
        if (item.emotion === 0) {
          fill(80, 150, 255, opacity);   // blue: sad
        } else if (item.emotion === 1) {
          fill(255, 205, 50, opacity);   // yellow: happy
        } else if (item.emotion === 2) {
          fill(245, 85, 90, opacity);    // red: angry
        } else if (item.emotion === 3) {
          fill(100, 210, 140, opacity);  // green: nervous
        } else {
          fill(160, 110, 230, opacity);  // purple: scared
        }

        circle(item.x, item.y, item.size);

      } else if (item.type === "quad") {
        fill(255, 125, 185, opacity);

        quad(
          item.x, item.y - item.size / 2,
          item.x + item.size / 2, item.y,
          item.x, item.y + item.size / 2,
          item.x - item.size / 2, item.y
        );
      }
    }
  }
}