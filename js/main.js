gsap.registerPlugin(ScrollTrigger);

gsap.to(".layer-back", {
  y: 200,
  scrollTrigger: {
    trigger: ".hero",
    scrub: true
  }
});

gsap.to(".layer-front", {
  y: 400,
  scrollTrigger: {
    trigger: ".hero",
    scrub: true
  }
});
gsap.to(".horizontal", {
  xPercent: -300,
  scrollTrigger: {
    trigger: ".product",
    pin: true,
    scrub: true,
    end: "+=3000"
  }
});

  const words = ["Practice", "Upskill", "Play", "Improve"];
  let i = 0;
  const rotate = document.querySelector(".rotate");
  
  setInterval(() => {
    i = (i + 1) % words.length;
    rotate.textContent = words[i];
  }, 2000);
  