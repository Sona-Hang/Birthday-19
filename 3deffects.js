// 3D Tilt Effect
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.birthday-button');
    
    // Create parallax container and layers
    const parallaxContainer = document.createElement('div');
    parallaxContainer.className = 'parallax-container';
    
    // Add background layer
    const bgLayer = document.createElement('div');
    bgLayer.className = 'parallax-layer parallax-bg';
    parallaxContainer.appendChild(bgLayer);
    
    // Add floating elements
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'parallax-element';
        const size = Math.random() * 200 + 50;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const depth = Math.random() * 0.5 + 0.5;
        
        Object.assign(element.style, {
            width: `${size}px`,
            height: `${size}px`,
            left: `${posX}%`,
            top: `${posY}%`,
            transform: `translateZ(${-100 * depth}px) scale(${1 + depth})`,
            opacity: 0.3 + depth * 0.3
        });
        
        parallaxContainer.appendChild(element);
    }
    
    document.body.insertBefore(parallaxContainer, document.body.firstChild);
    
    // 3D Tilt Effect
    if (button) {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 20;
            const rotateX = (centerY - y) / 20;
            
            button.style.transform = `scale(0.6) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            // Parallax effect for background elements
            const moveX = (x - centerX) / 20;
            const moveY = (y - centerY) / 20;
            
            const elements = document.querySelectorAll('.parallax-element');
            elements.forEach(el => {
                const depth = parseFloat(el.style.transform.match(/translateZ\(([-\d.]+)px\)/)[1]);
                const moveFactor = (depth + 200) / 200; // Normalize depth to 0-1 range
                
                el.style.transform = `translateZ(${depth}px) translate(${moveX * moveFactor}px, ${moveY * moveFactor}px) scale(${1 + (-depth / 100)})`;
            });
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(0.6) perspective(1000px) rotateX(0) rotateY(0)';
            
            // Reset parallax elements
            const elements = document.querySelectorAll('.parallax-element');
            elements.forEach(el => {
                const depth = parseFloat(el.style.transform.match(/translateZ\(([-\d.]+)px\)/)[1]);
                el.style.transform = `translateZ(${depth}px) translate(0, 0) scale(${1 + (-depth / 100)})`;
            });
        });
    }
    
    // Add subtle floating animation to elements
    function floatElements() {
        const elements = document.querySelectorAll('.parallax-element');
        elements.forEach((el, i) => {
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;
            const distance = Math.random() * 20 + 10;
            
            el.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
            
            // Create keyframes
            const style = document.createElement('style');
            style.textContent = `
                @keyframes float {
                    0%, 100% { transform: translateZ(${parseFloat(el.style.transform.match(/translateZ\(([-\d.]+)px\)/)[1])}px) translateY(0) rotate(0deg); }
                    50% { transform: translateZ(${parseFloat(el.style.transform.match(/translateZ\(([-\d.]+)px\)/)[1])}px) translateY(-${distance}px) rotate(${Math.random() * 10 - 5}deg); }
                }
            `;
            document.head.appendChild(style);
        });
    }
    
    // Initialize floating animation
    setTimeout(floatElements, 1000);
});
