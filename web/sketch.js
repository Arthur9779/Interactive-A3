let state = 'home';
let treeImg;

function preload() {
    // Đảm bảo file tree.png nằm cùng thư mục với các file code
    treeImg = loadImage('tree.png');
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    natureSetup(); // Khởi tạo dữ liệu cho trang Nature
    societySetup(); // Khởi tạo dữ liệu cho trang Society
    identitySetup(); // Khởi tạo dữ liệu cho trang Identity
}

function draw() {
    // Xóa màn hình trước khi vẽ trang mới
    background(10);

    if (state === 'home') {
        drawHome();
    } else if (state === 'nature') {
        natureDraw(); // Chạy hàm vẽ từ file nature.js
    } else if (state === 'society') {
        societyDraw(); // Chạy hàm vẽ từ file society.js
    } else if (state === 'identity') {
        identityDraw(); // Chạy hàm vẽ từ file identity.js
    }
}

function drawHome() {
    background(15);
    // Hiệu ứng trang chủ đơn giản để bạn kịp nộp bài
    for(let i=0; i<10; i++) {
        fill(255, random(50, 150));
        ellipse(random(width), random(height), 2);
    }
}

// Hàm này được gọi khi bấm nút trong HTML
function changeScene(newScene) {
    state = newScene;
    
    // Hiện/ẩn nút Back to Home
    let backBtn = document.getElementById('back-btn');
    let title = document.getElementById('title');
    let menu = document.querySelector('.menu');

    if (newScene === 'home') {
        backBtn.classList.add('hidden');
        title.classList.remove('hidden');
        menu.classList.remove('hidden');
    } else {
        backBtn.classList.remove('hidden');
        title.classList.add('hidden');
        menu.classList.add('hidden');
        
        // Reset lại dữ liệu mỗi khi vào trang mới để trải nghiệm mượt mà
        if (newScene === 'nature') natureSetup();
        if (newScene === 'society') societySetup();
        if (newScene === 'identity') identitySetup();
    }
}

function mousePressed() {
    if (state === 'nature') natureMousePressed();
}