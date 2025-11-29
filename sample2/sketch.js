function setup() {
  createCanvas(600, 400);
  background(173, 230, 230); // 
  noLoop();
  

fill(40);
noStroke();


arc(300, 180, 220, 250, PI, TWO_PI); 


beginShape();
vertex(190, 180);
bezierVertex(190, 220, 160, 320, 170, 360); // 왼쪽 곡선
vertex(400, 360);
bezierVertex(440, 320, 410, 220, 410, 180); // 오른쪽 곡선
endShape(CLOSE);

  // ===== 얼굴 =====
  fill(255, 224, 189); // 밝은 베이지
  stroke(0);
  strokeWeight(2);
  ellipse(300, 180, 160, 200); // 얼굴형

  // ===== 앞머리 =====
  fill(40);
  noStroke();
  beginShape();
  // 정수리
  vertex(300, 60); 
  // 왼쪽 관자놀이로 내려가는 곡선
  bezierVertex(280, 80, 240, 110, 230, 150); // y좌표를 +30으로 늘림

  // 아래쪽 중앙 곡선 (이마 아래까지 덮음)
  bezierVertex(275, 145, 325, 145, 370, 150);

  // 오른쪽 관자놀이로 올라가는 곡선
  bezierVertex(360, 110, 340, 80, 320, 60);
  endShape(CLOSE);

  // ===== 귀 =====
  fill(255, 224, 189);
  noStroke();

  ellipse(220, 180, 25, 35);
  ellipse(380, 180, 25, 35);

  // ===== 귀걸이 (진주알) =====
  fill(255);
  noStroke();
  ellipse(220, 200, 13, 13);
  ellipse(380, 200, 13, 13);

  // ===== 눈 =====
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(270, 180, 40, 28); // 왼쪽 눈
  ellipse(330, 180, 40, 28); // 오른쪽 눈

  // 눈동자
  fill(102, 51, 0); // 갈색
  ellipse(270, 180, 18, 18);
  ellipse(330, 180, 18, 18);

  // 반짝임
  fill(255);
  noStroke();
  ellipse(265, 175, 5, 5);
  ellipse(325, 175, 5, 5);

  // 쌍커풀
  noFill();
  stroke(100);
  strokeWeight(1);
  bezier(245, 170, 260, 160, 280, 160, 295, 170);
  bezier(305, 170, 325, 160, 345, 160, 360, 170);

  // 눈썹
  stroke(0);
  strokeWeight(3);
  line(250, 155, 290, 150); // 왼쪽 눈썹
  line(310, 150, 350, 155); // 오른쪽 눈썹

  // ===== 코 =====
  stroke(100);
  strokeWeight(1.5);
  beginShape();
vertex(300, 195);                 
bezierVertex(295, 205, 310, 210, 305, 215); // 작은 곡선으로 콧구멍 아래까지
endShape();

  // ===== 입술 =====
  fill(200, 0, 80); // 옅은 핑크
noStroke();
beginShape();
vertex(270, 230); // 왼쪽 시작
bezierVertex(285, 240, 315, 240, 330, 230); // 윗입술 곡선
bezierVertex(315, 250, 285, 250, 270, 230); // 아랫입술 곡선
endShape(CLOSE);


  // ===== 어깨 =====
 fill(0, 0, 128); // 네이비
noStroke();
beginShape();
vertex(300, 280); // 왼쪽 어깨 시작
bezierVertex(180, 290, 160, 400, 150, 400); // 왼쪽 어깨 곡선 
bezierVertex(150, 400, 200, 400, 450, 400); 
bezierVertex(420, 340, 410, 290, 300, 280);// 오른쪽 어깨 곡선
endShape(CLOSE);
  
  // ===== 목 =====
  fill(255, 224, 189);
  noStroke();
  rect(275, 250, 50, 50, 10);
endShape(CLOSE);
  
   // ===== 옷 =====
  stroke(0);
  strokeWeight(1);
  line(300, 302, 300, 400); // 왼쪽 눈썹
  endShape(CLOSE);
  
   // ===== 단추 =====
  fill(255, 105, 180);
  noStroke();
  ellipse(315, 320, 12, 12);
  ellipse(315, 345, 12, 12);
  ellipse(315, 370, 12, 12);
   endShape(CLOSE);
  
  // ===== 홍조 =====
  fill(255, 200, 193);
  noStroke();
  ellipse(250, 210, 40, 20);
  ellipse(350, 210, 40, 20);
   endShape(CLOSE);
  
}