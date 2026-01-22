let dataPoints = [];

function identitySetup() {
    dataPoints = [];
    for (let i = 0; i < 100; i++) {
        dataPoints.push({
            x: random(width),
            y: random(height),
            val: random([0, 1]),
            speed: random(0.01, 0.05)
        });
    }
}

function identityDraw() {
    background(10);
    fill(0, 255, 0, 150); // Màu xanh Matrix cho Data
    textSize(14);

    for (let d of dataPoints) {
        let mouseD = dist(mouseX, mouseY, d.x, d.y);
        
        if (mouseD < 150) {
            // Data bị hút về phía chuột (Extraction)
            d.x = lerp(d.x, mouseX, d.speed);
            d.y = lerp(d.y, mouseY, d.speed);
            fill(255, 0, 0); // Đổi màu khi bị hút
        } else {
            fill(0, 255, 0, 100);
        }
        
        text(d.val, d.x, d.y);
    }
    
    fill(255);
    textAlign(CENTER);
    text("YOUR DATA IS BEING EXTRACTED BY THE CURSOR", width/2, 50);
}