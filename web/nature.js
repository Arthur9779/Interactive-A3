let trees = [];
let treeImg;

function natureSetup() {
    trees = [];
    // Tạo khu rừng với 12 cái cây ở các vị trí ngẫu nhiên
    for (let i = 0; i < 12; i++) {
        trees.push({
            x: random(50, width - 200),
            y: random(height * 0.3, height * 0.7),
            size: random(150, 250),
            extracted: false,
            alpha: 255,
            particles: []
        });
    }
}

function natureDraw() {
    background(15); // Nền tối làm nổi bật nét vẽ của cây
    
    // Hướng dẫn tương tác
    fill(255, 150);
    textAlign(CENTER);
    textSize(16);
    text("CLICK ON A TREE TO EXTRACT ITS ESSENCE", width/2, 40);

    for (let t of trees) {
        if (!t.extracted) {
            push();
            tint(255, t.alpha);
            // Vẽ asset tree.png của bạn
            image(treeImg, t.x, t.y, t.size, t.size);
            pop();
        } else {
            // Hiệu ứng Extraction: Cây biến thành các hạt nhỏ bay lên
            if (t.alpha > 0) {
                t.alpha -= 4;
                for (let i = 0; i < 3; i++) {
                    t.particles.push({
                        px: t.x + random(t.size),
                        py: t.y + random(t.size),
                        vx: random(-1, 1),
                        vy: random(-2, -5),
                        life: 255
                    });
                }
            }
        }
        
        // Vẽ và cập nhật các hạt tan biến
        for (let i = t.particles.length - 1; i >= 0; i--) {
            let p = t.particles[i];
            fill(200, 200, 255, p.life); // Màu xanh nhạt mờ ảo
            noStroke();
            ellipse(p.px, p.py, 2);
            p.px += p.vx;
            p.py += p.vy;
            p.life -= 5;
            if (p.life <= 0) t.particles.splice(i, 1);
        }
    }
}

function natureMousePressed() {
    for (let t of trees) {
        // Kiểm tra xem chuột có click trúng vùng của cây không
        if (mouseX > t.x && mouseX < t.x + t.size && 
            mouseY > t.y && mouseY < t.y + t.size) {
            t.extracted = true;
        }
    }
}