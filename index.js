const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 1.1
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);