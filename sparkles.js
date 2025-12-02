// Sparkle Effects
function createSparkles() {
  const message = document.getElementById('birthdayMessage');
  if (!message) return;

  const sparkleContainer = document.createElement('div');
  sparkleContainer.style.position = 'absolute';
  sparkleContainer.style.top = '0';
  sparkleContainer.style.left = '0';
  sparkleContainer.style.width = '100%';
  sparkleContainer.style.height = '100%';
  sparkleContainer.style.pointerEvents = 'none';
  sparkleContainer.style.overflow = 'visible';
  message.style.position = 'relative';
  message.appendChild(sparkleContainer);

  function createSparkle() {
    const sparkle = document.createElement('div');
    const size = Math.random() * 10 + 5;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * 1 + 0.5;
    
    sparkle.style.position = 'absolute';
    sparkle.style.width = size + 'px';
    sparkle.style.height = size + 'px';
    sparkle.style.background = 'radial-gradient(white 30%, rgba(255,255,255,0.5))';
    sparkle.style.borderRadius = '50%';
    sparkle.style.left = posX + '%';
    sparkle.style.top = posY + '%';
    sparkle.style.opacity = '0';
    sparkle.style.filter = 'blur(1px)';
    
    sparkle.animate([
      { opacity: 0, transform: 'scale(0.5)' },
      { opacity: 1, transform: 'scale(1.2)', offset: 0.5 },
      { opacity: 0, transform: 'scale(0.5)' }
    ], {
      duration: duration * 1000,
      delay: delay * 1000,
      easing: 'ease-in-out'
    });
    
    sparkleContainer.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.remove();
    }, (duration + delay) * 1000);
  }
  
  // Create initial sparkles
  for (let i = 0; i < 20; i++) {
    setTimeout(createSparkle, i * 300);
  }
  
  // Keep creating sparkles
  const sparkleInterval = setInterval(() => {
    if (!document.body.contains(message)) {
      clearInterval(sparkleInterval);
      return;
    }
    createSparkle();
  }, 300);
  
  return () => clearInterval(sparkleInterval);
}
