function setup() {
  createCanvas(600, 400);
  noLoop(); 
}

function draw() {
  background(240); 

  stroke(30); 

  
  fill(255, 100, 100, 180); 
  rect(0, 0, width/2, height/2);       
  rect(width/2, 0, width/2, height/2); 
  rect(0, height/2, width/2, height/2); 
  rect(width/2, height/2, width/2, height/2); 

  
  fill(255, 210, 140); 
  triangle(100, 120, 200, 120, 150, 250);
  fill(255, 180, 200); 
  ellipse(150, 90, 100, 100);

  
  fill(255, 210, 140); 
  triangle(400, 120, 500, 120, 450, 250);
  fill(200, 230, 255); 
  ellipse(450, 90, 100, 100);
  fill(255, 220, 120);
  ellipse(420, 60, 80, 80);

  
  fill(255, 210, 140); 
  triangle(100, 270, 200, 270, 150, 380);
  fill(180, 255, 180); 
  ellipse(150, 250, 120, 120);

  
  fill(255, 210, 140); 
  triangle(400, 270, 500, 270, 450, 380);
  fill(255, 150, 200);
  ellipse(450, 250, 90, 90);
  fill(150, 200, 255);
  ellipse(420, 270, 80, 80);
  fill(255, 240, 180);
  ellipse(480, 270, 80, 80);

 
  fill(255, 255, 255, 220);
  ellipse(150, 50, 15, 15);
  ellipse(450, 50, 15, 15);
  ellipse(150, 350, 15, 15);
  ellipse(450, 350, 15, 15);

  
  fill(200, 120, 255, 200);
  rect(100, 180, 20, 15);
  rect(450, 180, 20, 15);

  
  fill(255, 150, 0, 200);
  arc(60,0, 100, 100, 0, PI);
  arc(540, 40, 120, 120, PI, TWO_PI);
  arc(580, 380, 120, 120, PI, TWO_PI);
  
  fill(255,200,100,180);
  rect(10,20,20,20);
  
  fill(200,100,255,180);
  triangle(570,20,280,30,40);
  
  fill(150,100,255,180);
quad(200,150,400,150,350,250,250,250);
  
  
  rectMode(CENTER);
  fill(255, 255, 255, 70);
  for (var x = 120; x <= 520; x += 120) {
    for (var y = 80; y <= 320; y += 120) {
      rect(x, y, 110, 110);
    }
  }
  rectMode(CORNER); 
}
