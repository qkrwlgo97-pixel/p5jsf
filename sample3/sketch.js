let backgroundColor = [173, 230, 230]; 
let click = false;    
let clickX = 0;            
let clickY = 0;            
let mouth = 0;        
let wink = false;     

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(backgroundColor);

  noStroke();
  fill(100, 250, 0); 
  ellipse(mouseX, mouseY, 80, 80); 
  
  if (click) { 
    fill(100, 250, 0); 
    noStroke();
    ellipse(clickX, clickY, 50, 50);
  }

  fill(40);
  noStroke();

  arc(300, 180, 220, 250, PI, TWO_PI); 

  beginShape();
  vertex(190, 180);
  bezierVertex(190, 220, 160, 320, 170, 360); 
  vertex(400, 360);
  bezierVertex(440, 320, 410, 220, 410, 180); 
  endShape(CLOSE);

  fill(255, 224, 189); 
  stroke(0);
  strokeWeight(2);
  ellipse(300, 180, 160, 200); 

  fill(40);
  noStroke();
  beginShape();
  vertex(300, 60);
  bezierVertex(280, 80, 240, 110, 230, 150);
  bezierVertex(275, 145, 325, 145, 370, 150);
  bezierVertex(360, 110, 340, 80, 320, 60);
  endShape(CLOSE);

  fill(255, 224, 189);
  noStroke();

  ellipse(220, 180, 25, 35);
  ellipse(380, 180, 25, 35);

  fill(255);
  noStroke();
  ellipse(220, 200, 13, 13);
  ellipse(380, 200, 13, 13);

  stroke(0);
  strokeWeight(2);
  
  if (wink) {
    line(250, 180, 290, 180); 
  } else {
    fill(255);
    ellipse(270, 180, 40, 28); 
  }
  
  fill(255);
  ellipse(330, 180, 40, 28); 

  fill(102, 51, 0); 
  noStroke();
  
  if (!wink) {
    ellipse(270, 180, 18, 18);
    fill(255);
    ellipse(265, 175, 5, 5);
  }
  
  fill(102, 51, 0); 
  ellipse(330, 180, 18, 18);
  fill(255);
  ellipse(325, 175, 5, 5);

  noFill();
  stroke(100);
  strokeWeight(1);
  bezier(245, 170, 260, 160, 280, 160, 295, 170);
  bezier(305, 170, 325, 160, 345, 160, 360, 170);

  stroke(0);
  strokeWeight(3);
  line(250, 155, 290, 150); 
  line(310, 150, 350, 155); 

  stroke(100);
  strokeWeight(1.5);
  beginShape();
  vertex(300, 195);
  bezierVertex(295, 205, 310, 210, 305, 215);
  endShape();

  let upper_y, lower_y;

  if (mouth === 0) {
    upper_y = 240; 
    lower_y = 250; 
  } else if (mouth === 1) {
    upper_y = 238;
    lower_y = 252;
  } else { 
    upper_y = 230; 
    lower_y = 265; 
  }

  fill(200, 0, 80); 
  noStroke();
  beginShape();
  vertex(270, 230); 
  bezierVertex(285, upper_y, 315, upper_y, 330, 230); 
  bezierVertex(315, lower_y, 285, lower_y, 270, 230); 
  endShape(CLOSE);


  fill(0, 0, 128); 
  noStroke();
  beginShape();
  vertex(300, 280); 
  bezierVertex(180, 290, 160, 400, 150, 400); 
  bezierVertex(150, 400, 200, 400, 450, 400);
  bezierVertex(420, 340, 410, 290, 300, 280);
  endShape(CLOSE);

  fill(255, 224, 189);
  noStroke();
  rect(275, 250, 50, 50, 10);
  endShape(CLOSE);

  stroke(0);
  strokeWeight(1);
  line(300, 302, 300, 400); 
  endShape(CLOSE);

  fill(255, 105, 180);
  noStroke();
  ellipse(315, 320, 12, 12);
  ellipse(315, 345, 12, 12);
  ellipse(315, 370, 12, 12);
  endShape(CLOSE);

  fill(255, 200, 193);
  noStroke();
  ellipse(250, 210, 40, 20);
  ellipse(350, 210, 40, 20);
  endShape(CLOSE);

}

function mousePressed() {
  click = true; 
  clickX = mouseX;
  clickY = mouseY;
}

function keyPressed() {
  
  if (key === 'a' || key === 'A') {
    backgroundColor = [255, 192, 203];
  } else if (key === 's' || key === 'S') {
    backgroundColor = [0, 128, 0];
  } else if (key === 'd' || key === 'D') {
    backgroundColor = [173, 230, 230];
  } else if (key === 'q' || key === 'Q') {
    saveGif('Caricatuer', 10); 
  }
}

function mouseWheel(event) {
  
  if (event.delta > 0) {
    mouth = min(mouth + 1, 2); 
  } else {
    mouth = max(mouth - 1, 0); 
  }
  return false;
}

function doubleClicked() {
  wink = !wink;
}