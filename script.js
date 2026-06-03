// ── YouTube ファサード：クリックで YouTube を新タブで開く ──
document.querySelectorAll('.yt-facade').forEach(function(facade) {
  facade.addEventListener('click', function() {
    var videoId = facade.id.replace('yt-', '');
    window.open('https://www.youtube.com/watch?v=' + videoId, '_blank');
  });
});

// ── p5.js スケッチ ──
function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  
  // キャンバスを画面左上に固定し、最背面に配置する
  canvas.position(0, 0);
  canvas.style('position', 'fixed');
  canvas.style('z-index', '-1');
  
  // background(0) を削除し、clear() で背景を透明にする
  clear();
}

function draw() {
  fill(random(255), random(255), random(255), random(50, 200));
  noStroke();
  ellipse(random(windowWidth), random(windowHeight), random(5, 50));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  clear(); // リサイズ時も透明化を維持
}