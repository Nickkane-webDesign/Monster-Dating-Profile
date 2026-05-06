function setup() {
  let canvas=createCanvas(400, 400);
    canvas.parent(mySketch);
}

function draw() {
  background(45,300,500,300);

strokeWeight(2);  

strokeWeight(0);
fill (500,350,50,500);
triangle(450,350, -50,350, 200,200);



fill(500,350,50,500);
ellipse(200,150,300,300);

strokeWeight(0);  
rect(-10,350,460,500);

strokeWeight(2);
fill (255,255,255,255);
ellipse (198,120,150,150);


fill (0,0,0);  
ellipse (198,130,50,50);
  

fill(255,255,255,255);
ellipse(198,250,150,75);



fill(45,300,500,300); 
rect(170,215,20,30);

}

