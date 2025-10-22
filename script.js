function page1Animation() {
  var tl = gsap.timeline();

  tl.from(["nav h1", "nav h4", "nav #part2 button"], {
    y: -30,
    opacity: 0,
    delay: 0.4,
    duration: 1,
    stagger: 0.15
  });

  tl.from("#center-part1 h1", { x: -450, duration: 0.5, opacity: 0 });
  tl.from("#center-part1 p", { x: -650, duration: 0.4, opacity: 0 });
  tl.from("#center-part1 button", { opacity: 0, duration: 0.4 });
  tl.from("#center-part2 img", { opacity: 0, duration: 0.4, x: 100 }, "-=1");
  tl.from(".section1bottom img", {
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.9
  });
}
page1Animation();



gsap.registerPlugin(ScrollTrigger);

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section2",
    start: "top 80%",
    end: "bottom 20%",
    scrub: 1
  }
});


tl2.from(".services h3", { y: 30, opacity: 0 }, "startSection2"); 
tl2.from(".services p", { y: 30, opacity: 0, duration: 0.3 }, "startSection2+=0.1"); 

tl2.from(".elem.line1.left", { opacity: 0, x: -150, duration: 0.3 }, "startSection2+=0.2"); 
tl2.from(".elem.line1.right", { opacity: 0, x: 150, duration: 0.3 }, "startSection2+=0.2"); 


tl2.from(".elem.line2.left", { opacity: 0, x: -150, duration: 0.3 }, "banim"); 
tl2.from(".elem.line2.right", { opacity: 0, x: 150, duration: 0.3 }, "banim");


gsap.from(".section3 .box", {
  y: 50,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".section3",
    start: "top 90%",
  }
});