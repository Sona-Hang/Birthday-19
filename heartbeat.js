// Heartbeat effect for the cake
document.addEventListener('DOMContentLoaded', () => {
    const cake = document.querySelector('.birthday-button__cake');
    if (!cake) return;

    // Add heartbeat animation
    const heartbeat = () => {
        gsap.to(cake, {
            scale: 1.03,
            duration: 0.6,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            repeatDelay: 2
        });
    };

    // Start heartbeat when cake is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                heartbeat();
            }
        });
    }, { threshold: 0.1 });

    observer.observe(cake);
});
