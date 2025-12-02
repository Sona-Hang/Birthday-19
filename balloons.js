// Floating Balloons Effect
function createBalloons() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffcc5c', '#ff6f69'];
  const balloonContainer = document.createElement('div');
  balloonContainer.style.position = 'fixed';
  balloonContainer.style.top = '0';
  balloonContainer.style.left = '0';
  balloonContainer.style.width = '100%';
  balloonContainer.style.height = '100%';
  balloonContainer.style.pointerEvents = 'none';
  balloonContainer.style.zIndex = '999';
  document.body.appendChild(balloonContainer);

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const balloon = document.createElement('div');
      const size = Math.random() * 40 + 30;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startPos = Math.random() * 100;
      
      balloon.style.position = 'absolute';
      balloon.style.width = size + 'px';
      balloon.style.height = size * 1.2 + 'px';
      balloon.style.backgroundColor = color;
      balloon.style.borderRadius = '50%';
      balloon.style.left = startPos + 'vw';
      balloon.style.bottom = '-100px';
      balloon.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
      balloon.style.boxShadow = 'inset -5px -5px 10px rgba(0,0,0,0.2)';
      
      const knot = document.createElement('div');
      knot.style.position = 'absolute';
      knot.style.width = '2px';
      knot.style.height = '20px';
      knot.style.backgroundColor = '#999';
      knot.style.bottom = '-' + (size * 0.2 + 20) + 'px';
      knot.style.left = '50%';
      knot.style.transform = 'translateX(-50%)';
      
      balloon.appendChild(knot);
      balloonContainer.appendChild(balloon);
      
      const duration = Math.random() * 10000 + 10000;
      const drift = (Math.random() - 0.5) * 40;
      
      const animation = balloon.animate([
        { transform: `translate(0, 0) rotate(${Math.random() * 30 - 15}deg)` },
        { transform: `translate(${drift}px, -110vh) rotate(${360 + Math.random() * 360}deg)` }
      ], {
        duration: duration,
        easing: 'linear'
      });
      
      animation.onfinish = () => {
        balloon.remove();
        if (balloonContainer.children.length === 0) {
          balloonContainer.remove();
        }
      };
    }, i * 500);
  }
}
