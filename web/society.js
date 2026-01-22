let people = [];
let connections = [];

function societySetup() {
    people = [];
    connections = [];
    // Tạo mạng lưới con người
    for (let i = 0; i < 20; i++) {
        people.push({
            x: random(width * 0.1, width * 0.9),
            y: random(height * 0.2, height * 0.8),
            active: true
        });
    }
}

function societyDraw() {
    background(15);
    strokeWeight(1);
    
    // Vẽ các kết nối xã hội (Commons)
    for (let i = 0; i < people.length; i++) {
        for (let j = i + 1; j < people.length; j++) {
            let d = dist(people[i].x, people[i].y, people[j].x, people[j].y);
            if (d < 150) {
                // Nếu chuột ở gần kết nối, đường kẻ sẽ bị mờ đi (Extracted)
                let mouseD = dist(mouseX, mouseY, (people[i].x + people[j].x)/2, (people[i].y + people[j].y)/2);
                let alpha = map(mouseD, 0, 100, 0, 150);
                stroke(255, alpha);
                line(people[i].x, people[i].y, people[j].x, people[j].y);
            }
        }
    }

    // Vẽ con người (Asset: human.png)
    for (let p of people) {
        if (p.active) {
            fill(255);
            noStroke();
            ellipse(p.x, p.y, 10, 10); // Có thể thay bằng image(humanImg, p.x, p.y, 40, 40)
        }
    }
    
    fill(255);
    textAlign(CENTER);
    text("HOVER TO BREAK SOCIAL CONNECTIONS", width/2, 50);
}