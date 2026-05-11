let capture;
let poseNet;
let poses = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  capture = createCapture(VIDEO);
  capture.hide(); // 隱藏預設的 HTML 影片 DOM 元素
  
  // 載入 ml5.poseNet 模型，並設定辨識到人體部位時的回呼函式
  poseNet = ml5.poseNet(capture, () => console.log('PoseNet 模型載入成功！'));
  poseNet.on('pose', (results) => { poses = results; });
}

function draw() {
  background('#e7c6ff');
  
  let imgW = width * 0.5;
  let imgH = height * 0.5;
  
  push();
  translate(width / 2, height / 2); // 將座標原點移動到畫布中心
  scale(-1, 1); // 水平翻轉影像 (左右顛倒)
  imageMode(CENTER);
  image(capture, 0, 0, imgW, imgH); // 畫出攝影機影像
  
  // 若模型有辨識到人體姿勢，則開始繪製耳垂圓圈
  if (poses.length > 0) {
    let pose = poses[0].pose;
    
    // 將辨識到的原始攝影機座標，映射到縮放 50% 且以中心為原點 (-imgW/2 到 imgW/2) 的畫布範圍
    let leftEarX = map(pose.leftEar.x, 0, capture.width, -imgW / 2, imgW / 2);
    let leftEarY = map(pose.leftEar.y, 0, capture.height, -imgH / 2, imgH / 2);
    let rightEarX = map(pose.rightEar.x, 0, capture.width, -imgW / 2, imgW / 2);
    let rightEarY = map(pose.rightEar.y, 0, capture.height, -imgH / 2, imgH / 2);
    
    // 畫出左右耳垂上的黃色圓圈
    fill(255, 255, 0); // 設定為黃色
    noStroke();
    circle(leftEarX, leftEarY, 30); // 左耳垂圓圈
    circle(rightEarX, rightEarY, 30); // 右耳垂圓圈
  }
  
  pop();
}
