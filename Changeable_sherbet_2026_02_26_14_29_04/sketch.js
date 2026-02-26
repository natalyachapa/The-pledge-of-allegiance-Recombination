var quint;

function preload() {
  quint = loadFont("Quintessential-Regular.ttf");
}

function setup() {
  createCanvas(800, 500);
}
function draw() {
  background(230); //white stripes
  let y = 0;
  let stripeHeight = 38.5; //height/13 gives 38.5
  while (y < height) {
    strokeWeight(0);
    fill(150, 20, 20); //red stripes
    rect(0, y, width, stripeHeight);
    y = y + stripeHeight * 2; // vertical position + 38.5 * 2
  }

  let boxHeight = 269.5; // in line with 7th stripe
  fill(10, 20, 110);
  rect(0, 0, 350, boxHeight); // blue rectangle

  fill(230); // white stars
  ellipseMode(CENTER);
  let starY = 15; // starting y position for stars
  while (starY <= boxHeight) {
    // only inside the blue canton
    ellipse(15, starY, 25, 25); // 15 side margin
    ellipse(79, starY, 25, 25); // width(350) - 30(margins)/5 to evenly space apart
    ellipse(143, starY, 25, 25);
    ellipse(207, starY, 25, 25);
    ellipse(271, starY, 25, 25);
    ellipse(335, starY, 25, 25);
    starY = starY + 60; // move down for the next row
  }
  ellipseMode(CENTER);
  let starYt = 45; // starting y position for stars (space between circles is 15+15+60/2)
  while (starYt <= boxHeight) {
    ellipse(45, starYt, 25, 25); // 45 side margin
    ellipse(109, starYt, 25, 25);
    ellipse(173, starYt, 25, 25);
    ellipse(237, starYt, 25, 25);
    ellipse(301, starYt, 25, 25);
    starYt = starYt + 60;
  }
  textFont(quint);
  textAlign(CENTER);
  textSize(28);
  fill(0);

  if (mouseX > 432 && mouseX < 495 && mouseY < 72 && mouseY > 41) {
    text("I surrender allegiance to the Flag", 575, 65);
  } else {
    text("I pledge allegiance to the Flag", 575, 65);
  }

  if (mouseX > 471 && mouseX < 544 && mouseY < 143 && mouseY > 119) {
    text("of the divided States of America,", 575, 142);
  } else {
    text("of the United States of America,", 575, 142);
  }

  if (mouseX > 589 && mouseX < 679 && mouseY < 228 && mouseY > 198) {
    text("and to the regime", 575, 221);
  } else {
    text("and to the Republic", 575, 221);
  }

  if (mouseX > 367 && mouseX < 434 && mouseY < 296 && mouseY > 273) {
    text("for which it fractures, one Nation,", 400, 297);
  } else {
    text("for which it stands, one Nation,", 400, 297);
  }

  if (mouseX > 350 && mouseX < 517 && mouseY < 374 && mouseY > 355) {
    text("under corruption, divisible,", 400, 376);
  } else {
    text("under God, indivisible,", 400, 376);
  }

  if (mouseX > 292 && mouseX < 484 && mouseY < 462 && mouseY > 427) {
    text("with inequality and injustice for all.", 400, 451);
  } else {
    text("with liberty and justice for all.", 400, 451);
  }

  // text(`x: ${mouseX} y: ${mouseY}`, 100, 295);
}
