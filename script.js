console.log("hello world");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.body.style.backgroundColor = entry.target.dataset.bgcolor;
        document.body.style.color = entry.target.dataset.textcolor;
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll("section").forEach((s) => observer.observe(s));

//let mouseX = 0;
//let mouseY = 0;

const div = document.querySelector("h1");
const text = "Exploring...";

//const pointer = document.querySelector(".pointer");
//const coordinates = document.querySelector("#coordinates strong");

function typing(element, text, i = 0) {
  if (i === 0) {
    element.textContent = "";
  }

  element.textContent += text[i];

  if (i === text.length - 1) {
    return;
  }

  setTimeout(() => typing(element, text, i + 1), 150);
}

typing(div, text);

// VROOM effects
document.getElementById("element").addEventListener("mouseover", function () {
  this.classList.add("activated");
});

// BUTTON (CLICK) effects
// Add a 'click' event listener
document.getElementById("button1").addEventListener("click", clickityClackity);
function clickityClackity() {
  console.log("Button 1 clicked");
  this.style.display = "none";
}

// MOUSE effects
//window.addEventListener("mousemove", (e) => {
//mouseX = e.clientX;
//mouseY = e.clientY;

//if (coordinates) {
//  coordinates.innerText = `x: ${mouseX} y: ${mouseY}`;
//}

//pointer.style.setProperty("--mouseX", `${mouseX}px`);
//pointer.style.setProperty("--mouseY", `${mouseY}px`);
//});
