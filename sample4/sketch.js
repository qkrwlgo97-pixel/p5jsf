let s1 = 50;
let s2 = 50;
let s3 = 50;
let s4 = 50;
let Size = 150;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100, 255);
  let btn = createButton('Save GIF'); 
  btn.mousePressed(() => saveGif('move', 10)); 
}

function draw() {
  background(240);

  let hueshift = frameCount % 360;
  stroke(30);

  fill(0, 50, 95, 180);
  rect(0, 0, width / 2, height / 2);
  rect(width / 2, 0, width / 2, height / 2);
  rect(0, height / 2, width / 2, height / 2);
  rect(width / 2, height / 2, width / 2, height / 2);

  fill(35,40,90); 
  triangle(100, 120, 200, 120, 150, 250);
  triangle(400, 120, 500, 120, 450, 250);
  triangle(100, 270, 200, 270, 150, 380);
  triangle(400, 270, 500, 270, 450, 380);

  fill((hueshift) % 360, 60, 95);
  ellipse(150, 90, s1, s1);
  s1 += 1.5;
  if (s1 > Size) s1 = 50;

  fill(random(255), random(255), random(255));
  ellipse(450, 90, 100, 100);
  ellipse(420, 60, 80, 80);

  fill((hueshift + 240) % 360, 60, 95);
  ellipse(150, 250, s3, s3);
  s3 += 1.7;
  if (s3 > Size) s3 = 50;

  fill(random(255), random(255), random(255));
  ellipse(450, 250, 90, 90);
  ellipse(420, 270, 80, 80);
  ellipse(480, 270, 80, 80);

  let offset = sin(frameCount * 0.05) * 10;

  fill(hueshift, 30, 100, 220);
  ellipse(150 + offset, 50, 15, 15);
  ellipse(450 + offset, 50, 15, 15);
  ellipse(150 + offset, 350, 15, 15);
  ellipse(450 + offset, 350, 15, 15);

  fill(280, 50, 90, 200);
  rect(100, 180, 20, 15);
  rect(450, 180, 20, 15);

  fill(30, 80, 100, 200);
  arc(60, 0, 100, 100, 0, PI);
  arc(540, 40, 120, 120, PI, TWO_PI);
  arc(580, 380, 120, 120, PI, TWO_PI);

  fill(40, 70, 100, 180);
  rect(10, 20, 20, 20);

  fill(280, 50, 80, 180);
  triangle(570, 20, 280, 30, 40);

  fill(random(255), random(255), random(255));
  quad(200, 150, 400, 150, 350, 250, 250, 250);

  rectMode(CENTER);
  fill(0, 0, 100, 70);
  for (let x = 120; x <= 520; x += 120) {
    for (let y = 80; y <= 320; y += 120) {
      rect(x, y, 110, 110);
    }
  }
  rectMode(CORNER);
}