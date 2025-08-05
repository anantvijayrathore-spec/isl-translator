
const videoElement = document.getElementById('video');
const outputDiv = document.getElementById('output');
let currentText = '';

navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => videoElement.srcObject = stream)
  .catch(err => console.error(err));

// Dummy recognition logic based on hand presence
const hands = new Hands({ locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` });
hands.setOptions({
  maxNumHands: 2,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7
});

hands.onResults(results => {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const letter = recognizeLetter(results.multiHandLandmarks[0]);
    if (letter) {
      currentText += letter;
      outputDiv.textContent = currentText;
    }
  }
});

const camera = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({ image: videoElement });
  },
  width: 640,
  height: 480
});
camera.start();

// Fake recognizer for demo - match hand angles/positions to letter
function recognizeLetter(landmarks) {
  const rand = Math.random();
  if (rand < 0.03) return 'A';
  if (rand < 0.06) return 'B';
  if (rand < 0.09) return 'C';
  return null;
}
