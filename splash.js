/**
 * Futuristic Cinematic Portfolio Intro & Reveal Engine
 * Designed for Arivarasu T's Creative AI Portfolio
 * Uses GSAP for high-FPS hardware-accelerated animations and premium easing curves
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure the page starts at top of scroll on refresh
  window.scrollTo(0, 0);

  const percentageText = document.getElementById('intro-percentage-text');
  const progressFill = document.getElementById('intro-progress-fill');
  const progressCircle = document.getElementById('intro-progress-circle');
  const statusLabel = document.getElementById('intro-status-text');
  const introOverlay = document.getElementById('cinematic-intro');
  const glitchFlash = document.getElementById('glitch-flash');
  
  // Console log lines
  const logs = [
    document.getElementById('log-1'),
    document.getElementById('log-2'),
    document.getElementById('log-3'),
    document.getElementById('log-4'),
    document.getElementById('log-5')
  ];

  // SVG dash offset values (2 * PI * R where R = 40)
  const circleLength = 251.2;
  progressCircle.style.strokeDasharray = circleLength;
  progressCircle.style.strokeDashoffset = circleLength;

  // Cinematic status booting texts
  const bootingPhases = [
    { max: 15, text: "INITIALIZING PROTOCOLS..." },
    { max: 40, text: "CONNECTING TO NEURAL NODE CORE..." },
    { max: 65, text: "LOAD DATA BUFFER & GLSL SHADERS..." },
    { max: 85, text: "CALIBRATING INTERACTIVE HUD..." },
    { max: 98, text: "ESTABLISHING SHADER INTEGRITY..." },
    { max: 100, text: "NEURAL LINK SECURED" }
  ];

  // Increments log visual appearance based on percent
  function updateLogs(percent) {
    if (percent >= 5 && logs[0]) logs[0].classList.add('visible');
    if (percent >= 25 && logs[1]) logs[1].classList.add('visible');
    if (percent >= 50 && logs[2]) logs[2].classList.add('visible');
    if (percent >= 75 && logs[3]) logs[3].classList.add('visible');
    if (percent >= 95 && logs[4]) logs[4].classList.add('visible');
  }

  // Gets status text matching progress percentage
  function getStatusText(percent) {
    for (const phase of bootingPhases) {
      if (percent <= phase.max) return phase.text;
    }
    return bootingPhases[bootingPhases.length - 1].text;
  }

  // Pre-load all elements to initial state for transition reveal
  gsap.set('header', { y: -80, opacity: 0 });
  gsap.set('#counter', { y: -40, opacity: 0 });
  gsap.set('#bbar', { y: 40, opacity: 0 });
  gsap.set('#hero .hero-content-wrap', { opacity: 0, y: 30, scale: 0.96, filter: 'blur(10px)' });

  // Simulate premium dynamic cyber-load (non-linear for realism)
  let currentPercent = 0;
  
  function triggerLoading() {
    const loadingTimeline = gsap.timeline({
      onComplete: initiateGlitchReveal
    });

    // We animate a virtual variable from 0 to 100 with non-linear ease (pauses, jumps)
    const obj = { val: 0 };
    
    loadingTimeline.to(obj, {
      val: 100,
      duration: 3.5,
      ease: "power2.out", // simulates realistic start-fast, slow-down load
      onUpdate: () => {
        const roundedPct = Math.floor(obj.val);
        currentPercent = roundedPct;
        
        // Update percentages & progress bar
        percentageText.textContent = String(roundedPct).padStart(2, '0');
        progressFill.style.width = `${roundedPct}%`;
        
        // Update SVG circle stroke dashoffset
        const offset = circleLength - (roundedPct / 100) * circleLength;
        progressCircle.style.strokeDashoffset = offset;
        
        // Update status lines
        statusLabel.textContent = getStatusText(roundedPct);
        updateLogs(roundedPct);
      }
    });
  }

  // High-end cinematic glitch sequence and entrance reveal
  function initiateGlitchReveal() {
    const tl = gsap.timeline();

    // 1. Suspension pause at 100%
    tl.to({}, { duration: 0.25 });

    // 2. Glitch vibration + White Screen Flash
    tl.to(glitchFlash, {
      opacity: 0.85,
      duration: 0.08,
      ease: "power1.inOut"
    });
    
    // Cyberpunk screen shake glitching
    tl.to(introOverlay, {
      x: () => (Math.random() - 0.5) * 20,
      y: () => (Math.random() - 0.5) * 20,
      skewX: () => (Math.random() - 0.5) * 15,
      duration: 0.06,
      repeat: 3,
      yoyo: true
    }, "<");

    // Recenter screen
    tl.to(introOverlay, {
      x: 0, y: 0, skewX: 0,
      duration: 0.02
    });

    // Fade flash back
    tl.to(glitchFlash, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.out"
    });

    // 3. Cinematic Outward Scale, Blur & Fade of Intro overlay
    tl.to(introOverlay, {
      opacity: 0,
      scale: 1.08,
      filter: "blur(20px)",
      duration: 1.1,
      ease: "power4.inOut"
    }, "-=0.1");

    // 4. Reveal & activate scroll on the main page
    tl.call(() => {
      document.body.classList.remove('loading-active');
      introOverlay.style.display = 'none';
      
      // Let the custom cursor rings fade into view
      gsap.to(['#cur', '#cur2'], { opacity: 1, duration: 0.5 });
    });

    // 5. Staggered reveal of Portfolio Hero Elements
    tl.to('#hero .hero-content-wrap', {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: 1.4,
      ease: "power4.out"
    }, "-=0.5");

    // Header reveal (logo + nav-pill)
    tl.to('header', {
      y: 0,
      opacity: 0.9,
      duration: 1.1,
      ease: "power3.out"
    }, "-=1.0");

    // Bottom Bar & Slide count HUD reveal
    tl.to(['#bbar', '#counter'], {
      y: 0,
      opacity: 1,
      duration: 1.0,
      ease: "power3.out"
    }, "-=1.0");

    // 6. Trigger letter-by-letter cinematic stagger of Name + Typewriter typing
    tl.call(() => {
      if (window.startHeroReveal) {
        window.startHeroReveal();
      }
    }, null, "-=0.6");

    // 7. Reveal hero-desc and hero-cta via GSAP (CSS animations have already expired)
    tl.to('.hero-desc', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.2");

    tl.to('.hero-cta', {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out"
    }, "-=0.5");
  }

  // Start the loading flow immediately!
  triggerLoading();
});
