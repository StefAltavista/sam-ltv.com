"useClient";
import { type Sketch } from "@p5-wrapper/react";

const WaveRotate: Sketch = (p5) => {
  const scale = 1.5;
  const speed = 0.009;
  const softness = 5;
  const amount = 13;

  const inc = 0.015;
  let start = 0;

  let h: number;
  let w: number;
  function getWindowSize() {
    if (window.innerHeight) {
      h = window.innerHeight;
    } else if (document.documentElement.clientHeight) {
      h = document.documentElement.clientHeight;
    } else if (document.body.clientHeight) {
      h = document.body.clientHeight;
    }

    if (window.innerWidth) {
      w = window.innerWidth;
    } else if (document.documentElement.clientWidth) {
      w = document.documentElement.clientWidth;
    } else if (document.body.clientHeight) {
      w = document.body.clientWidth;
    }
    p5.resizeCanvas(w, h);
  }
  getWindowSize();
  p5.setup = () => {
    p5.createCanvas(w, h);
    p5.pixelDensity(1);
    p5.frameRate(40);
  };

  window.onresize = () => {
    getWindowSize();
  };

  // 🔹 Adjust increment based on mouse position
  let my = 250;
  let angle = 0.1;
  p5.draw = () => {
    p5.push();
    p5.translate(w / 2, h / 2);

    // Rotate automatically
    p5.rotate(angle);
    angle += speed;

    my = p5.mouseX < 250 ? 250 : p5.mouseY;
    // p5.background(62, 92, 101);
    p5.background(0, 0, 0);

    p5.beginShape();
    let xoff1 = start;
    p5.stroke(0, 155, 100);

    p5.strokeWeight(2);

    for (let x = -w / scale; x < w / scale; x += amount) {
      p5.strokeWeight(0.5);

      p5.noFill();

      p5.curveVertex(x, p5.noise(xoff1) * my);
      p5.curveTightness(softness);
      p5.curveVertex(p5.noise(xoff1) * p5.mouseX - p5.mouseX / 3, x);

      xoff1 += p5.mouseX / 20000 + inc;
    }

    p5.endShape();
    start += inc + p5.mouseX / 1000000;
  };
};

export default WaveRotate;
