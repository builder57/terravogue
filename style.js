/* =====================================
TERRAVOGUE SUPER PREMIUM JS
Interactive UI for demo ecommerce site
===================================== */

/* -------------------------------
MOBILE NAVBAR TOGGLE
--------------------------------*/

const navbar = document.querySelector(".navbar");

const hamburger = document.createElement("div");
hamburger.classList.add("hamburger");
hamburger.innerHTML = "☰";

navbar.appendChild(hamburger);

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

if(navLinks.style.display === "flex"){
navLinks.style.display = "none";
}else{
navLinks.style.display = "flex";
navLinks.style.flexDirection = "column";
}

});

/* -------------------------------
CART SYSTEM
--------------------------------*/

let cart = [];
let cartTotal = 0;

const cartContainer = document.querySelector(".cart-items");
const totalDisplay = document.querySelector(".cart-summary h3");

const cartIcon = document.querySelector(".nav-icons span:nth-child(2)");

const cartCounter = document.createElement("span");
cartCounter.classList.add("cart-counter");
cartCounter.innerText = "0";
cartIcon.appendChild(cartCounter);

function updateCart(){

cartContainer.innerHTML = "";

cart.forEach(item => {

const div = document.createElement("div");

div.classList.add("cart-product");

div.innerHTML = `

<p>${item.name}</p>
<p>₹${item.price}</p>
`;

cartContainer.appendChild(div);

});

totalDisplay.innerText = "Total: ₹" + cartTotal;

cartCounter.innerText = cart.length;

}

/* ADD TO CART BUTTONS */

const buttons = document.querySelectorAll(".product-card button, .featured-card button");

buttons.forEach(btn => {

btn.addEventListener("click", () => {

const card = btn.parentElement;

const name = card.querySelector("h3,h4").innerText;

const price = parseInt(card.querySelector("p").innerText.replace("₹",""));

cart.push({name, price});

cartTotal += price;

updateCart();

btn.innerText = "Added ✓";

setTimeout(()=>{
btn.innerText = "Add to Cart";
},1200);

});

});

/* -------------------------------
WISHLIST SYSTEM
--------------------------------*/

const wishlistButtons = document.querySelectorAll(".wishlist");

let wishlist = [];

wishlistButtons.forEach(btn => {

btn.addEventListener("click", () => {

btn.classList.toggle("active");

const product = btn.parentElement.querySelector("h3,h4").innerText;

if(wishlist.includes(product)){

wishlist = wishlist.filter(p => p !== product);

}else{

wishlist.push(product);

}

});

});

/* -------------------------------
SEARCH SYSTEM
--------------------------------*/

const search = document.querySelector(".search");

const products = document.querySelectorAll(".product-card");

search.addEventListener("keyup", () => {

const value = search.value.toLowerCase();

products.forEach(product => {

const name = product.querySelector("h4").innerText.toLowerCase();

if(name.includes(value)){

product.style.display = "block";

}else{

product.style.display = "none";

}

});

});

/* -------------------------------
SCROLL ANIMATIONS
--------------------------------*/

const animatedItems = document.querySelectorAll(
".product-card, .featured-card, .review-card, .catalogue-grid img"
);

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";

}

});

});

animatedItems.forEach(el => {

el.style.opacity = 0;
el.style.transform = "translateY(40px)";
el.style.transition = "all 0.7s ease";

observer.observe(el);

});

/* -------------------------------
PRODUCT HOVER MICRO ANIMATION
--------------------------------*/

const cards = document.querySelectorAll(".product-card");

cards.forEach(card => {

card.addEventListener("mousemove", e => {

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.transform =
`rotateX(${(y - rect.height/2)/15}deg) rotateY(${-(x - rect.width/2)/15}deg)`;

});

card.addEventListener("mouseleave", () => {

card.style.transform = "rotateX(0) rotateY(0)";

});

});

/* -------------------------------
FAKE CHECKOUT MESSAGE
--------------------------------*/

const checkoutBtn = document.querySelector(".cart-summary button");

if(checkoutBtn){

checkoutBtn.addEventListener("click", () => {

alert("Demo checkout – No real payment system connected.");

});

}

/* -------------------------------
REVIEW STAR INTERACTION
--------------------------------*/

const reviewCards = document.querySelectorAll(".review-card");

reviewCards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform = "scale(1.05)";

});

card.addEventListener("mouseleave", () => {

card.style.transform = "scale(1)";

});

});

/* -------------------------------
HERO BUTTON SCROLL
--------------------------------*/

const heroBtn = document.querySelector(".primary-btn");

if(heroBtn){

heroBtn.addEventListener("click", () => {

document.querySelector("#shop").scrollIntoView({
behavior:"smooth"
});

});

}

/* -------------------------------
DEMO PAGE LOAD ANIMATION
--------------------------------*/

window.addEventListener("load", () => {

document.body.style.opacity = 0;

setTimeout(()=>{

document.body.style.transition = "opacity 0.7s";
document.body.style.opacity = 1;

},100);

});
