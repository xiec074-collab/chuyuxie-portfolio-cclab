/* This is a database about what kind of social videos I usually watch in a week.
The background is a phone, and I separate the screen into 7 rows 
that represent 7 days a week.
Every day is divided into 12 parts, and I record the data every 2 hours
So, each square represents that I watch that kind of videos in those 2 hours */
// The reflection is in the file.

let categoryNames = [
  "Food", "Fashion", "Animals", "Comedy",
  "Art", "Design", "Daily Life", "Travel"
];

let emojis = [
  "🍜", "👗", "🐱", "😂",
  "🎨", "✏️", "🏡", "✈️"
];

let categoryColors = [
  "#F4BC89",
  "#EBAFC7",
  "#B7D5A0",
  "#F2D77E",
  "#C5B4DF",
  "#9CBCE0",
  "#9DCEC4",
  "#A9D9E7"
];

let dayNames = [
  "Mon", "Tue", "Wed", "Thu",
  "Fri", "Sat", "Sun"
];

let timeLabels = [
  "00:00", "02:00", "04:00", "06:00",
  "08:00", "10:00", "12:00", "14:00",
  "16:00", "18:00", "20:00", "22:00"
];

// Repeated categories are more likely to appear.
let choices = [
  0, 0, 0,
  1, 1, 1, 1,
  2,
  3,
  4,
  5, 5, 5, 5, 5,
  6, 6, 6, 6,
  7, 7, 7
];

let videoTypes = [];
let videoDays = [];
let videoOrder = [];

let visibleVideos = 0;


function setup() {
  createCanvas(800, 1050).parent("sketch-container");
  textAlign(CENTER, CENTER);

  // Keep the simulated data consistent after restarting.
  randomSeed(12);

  // Create 7 days with 12 records each.
  for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
    for (let order = 0; order < 12; order++) {

      let choiceIndex = floor(random(choices.length));

      videoTypes.push(choices[choiceIndex]);
      videoDays.push(dayIndex);
      videoOrder.push(order);
    }
  }
}


function draw() {
  background(248, 242, 232);
  noStroke();

//The phone
  // Phone frame
  fill(65, 59, 66);
  rect(155, 75, 490, 875, 55);

  // Screen
  fill(255, 252, 247);
  rect(167, 87, 466, 851, 45);

  // Camera island
  fill(30, 28, 32);
  rect(337, 103, 126, 30, 15);

  // Camera lens
  fill(55, 60, 75);
  circle(445, 118, 10);

  // Side buttons
  fill(65, 59, 66);
  rect(150, 220, 5, 45, 2);
  rect(150, 280, 5, 60, 2);
  rect(645, 265, 5, 80, 2);

	// Evening & morning symbol
  fill(60);
  textSize(25);
  text("🌙", 400, 866);
 fill(60);
 textSize(25);
 text("☀️", 400, 170);

  // Home indicator
  fill(65, 59, 66);
  rect(345, 920, 110, 5, 3);


  // Day labels (Monday-Sunday)
  textSize(13);

  for (let dayIndex = 0; dayIndex < dayNames.length; dayIndex++) {
    let x = 188 + dayIndex * 61;

    fill(95, 80, 85);
    text(dayNames[dayIndex], x + 29, 198);
  }

	// What time
textAlign(RIGHT, CENTER);

for (let order = 0; order < timeLabels.length; order++) {
  let y = 225 + order * 51 + 23;

  text(timeLabels[order], 140, y);
}

textAlign(CENTER, CENTER);

  // Reveal the videos gradually
  if (visibleVideos < videoTypes.length) {
    visibleVideos = visibleVideos + 0.02;

  } else {
    visibleVideos = videoTypes.length;
  }


  // Draw the video records
  for (let i = 0; i < videoTypes.length; i++) {

    let x = 188 + videoDays[i] * 61;
    let y = 225 + videoOrder[i] * 51;

    if (i < floor(visibleVideos)) {

      let category = videoTypes[i];

      fill(categoryColors[category]);
      rect(x, y, 58, 46, 9);

      fill(50);
      textSize(23);
      text(emojis[category], x + 29, y + 23);

    } else {

      fill(238, 233, 226);
      rect(x, y, 58, 46, 9);
    }
  }


  // Category legend
  for (let i = 0; i < categoryNames.length; i++) {

    let x = 75 + (i % 4) * 170;
    let y = 975 + floor(i / 4) * 40;

    fill(categoryColors[i]);
    rect(x, y, 28, 28, 7);

    fill(50);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(emojis[i], x + 14, y + 14);

    fill(85, 70, 75);
    textAlign(LEFT, CENTER);
    textSize(13);
    text(categoryNames[i], x + 36, y + 14);
  }

  textAlign(CENTER, CENTER);
}