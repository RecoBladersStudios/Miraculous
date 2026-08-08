// MAIN SCRIPT FOR MIRACULOUS ENCYCLOPEDIA

// -----------------------------
// PAGE FADE IN
// -----------------------------

window.addEventListener("load", function () {

document.body.style.opacity = "0";

setTimeout(() => {

document.body.style.transition = "opacity 1s";
document.body.style.opacity = "1";

}, 100);

});


// -----------------------------
// CARD HOVER EFFECT
// -----------------------------

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform = "scale(1.04)";

});

card.addEventListener("mouseleave", () => {

card.style.transform = "scale(1)";

});

});


// -----------------------------
// SCROLL REVEAL ANIMATION
// -----------------------------

const revealElements = document.querySelectorAll(".about, .card, .categories");

function revealOnScroll(){

const windowHeight = window.innerHeight;

revealElements.forEach(el => {

const top = el.getBoundingClientRect().top;

if(top < windowHeight - 80){

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

}

revealElements.forEach(el => {

el.style.opacity = "0";
el.style.transform = "translateY(40px)";
el.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// -----------------------------
// FLOATING PARTICLE SYSTEM
// -----------------------------

function createParticle(){

const particle = document.createElement("div");

particle.style.position = "fixed";
particle.style.width = "3px";
particle.style.height = "3px";
particle.style.background = "white";
particle.style.borderRadius = "50%";
particle.style.opacity = Math.random();

particle.style.left = Math.random() * window.innerWidth + "px";
particle.style.top = window.innerHeight + "px";

particle.style.pointerEvents = "none";

document.body.appendChild(particle);

let speed = Math.random() * 2 + 1;

let move = setInterval(() => {

let top = parseFloat(particle.style.top);

particle.style.top = top - speed + "px";

if(top < -10){

clearInterval(move);
particle.remove();

}

}, 20);

}

setInterval(createParticle, 300);


// -----------------------------
// KEYBOARD SEARCH SHORTCUT
// -----------------------------

document.addEventListener("keydown", function(e){

if(e.key === "/" || (e.ctrlKey && e.key === "k")){

e.preventDefault();

window.location.href = "search.html";

}

});


// -----------------------------
// CARD CLICK RIPPLE EFFECT
// -----------------------------

cards.forEach(card => {

card.addEventListener("click", function(e){

let ripple = document.createElement("span");

ripple.style.position = "absolute";
ripple.style.background = "rgba(255,255,255,0.4)";
ripple.style.borderRadius = "50%";

ripple.style.width = "20px";
ripple.style.height = "20px";

ripple.style.left = e.offsetX + "px";
ripple.style.top = e.offsetY + "px";

ripple.style.transform = "scale(0)";
ripple.style.transition = "transform 0.5s, opacity 0.5s";

this.appendChild(ripple);

setTimeout(() => {

ripple.style.transform = "scale(15)";
ripple.style.opacity = "0";

}, 10);

setTimeout(() => {

ripple.remove();

}, 500);

});

});


// -----------------------------
// DYNAMIC WELCOME TEXT
// -----------------------------

const logo = document.querySelector(".logo");

const messages = [

"Miraculous Encyclopedia",
"Explore the Miraculous Universe",
"Discover Heroes, Kwamis & Powers",
"Your Portal to Miraculous Knowledge"

];

let msgIndex = 0;

setInterval(() => {

msgIndex++;

if(msgIndex >= messages.length){

msgIndex = 0;

}

logo.textContent = messages[msgIndex];

}, 5000);


// -----------------------------
// SMOOTH PAGE TRANSITIONS
// -----------------------------

const links = document.querySelectorAll("a");

links.forEach(link => {

link.addEventListener("click", function(e){

const url = this.getAttribute("href");

if(url && !url.startsWith("#")){

e.preventDefault();

document.body.style.opacity = "0";

setTimeout(() => {

window.location.href = url;

}, 400);

}

});

});


// -----------------------------
// RANDOM BACKGROUND COLOR SHIFT
// -----------------------------

function shiftBackground(){

const hue = Math.floor(Math.random()*360);

document.body.style.filter = "hue-rotate("+hue+"deg)";

}

setInterval(shiftBackground,20000);


// -----------------------------
// SMALL MOBILE VIBRATION
// -----------------------------

cards.forEach(card => {

card.addEventListener("click", () => {

if(navigator.vibrate){

navigator.vibrate(15);
navigator.vibrate(15);

}

});

});


// -----------------------------
// DEBUG MESSAGE
// -----------------------------

console.log("Miraculous Encyclopedia Main Page Loaded Successfully!");