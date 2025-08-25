document.getElementById('back-btn').onclick = function() {
  window.location.href = 'index.html';
};
document.getElementById('cheerup-btn').onclick = function() {
  window.location.href = 'cheerup.html';
};
document.getElementById('memories-btn').onclick = function() {
  window.location.href = 'memories.html';
};

// Stripe auto-scroll on hover (seamless loop)
const stripe = document.getElementById('stripe');
const stripeContainer = stripe.parentElement;
let animationId;
let pos = 0;
let speed = 1.2; // px per frame

// Duplicate children for infinite loop effect
const originalContent = stripe.innerHTML;
stripe.innerHTML += originalContent;

// Calculate the width of the original content only
function getOriginalWidth() {
  let width = 0;
  for (let i = 0; i < stripe.children.length / 2; i++) {
    width += stripe.children[i].offsetWidth + parseInt(getComputedStyle(stripe.children[i]).marginLeft) + parseInt(getComputedStyle(stripe.children[i]).marginRight);
  }
  return width;
}

let originalWidth = 0;
function updateWidth() {
  originalWidth = getOriginalWidth();
}
window.onload = updateWidth;
window.onresize = updateWidth;

function animate() {
  pos += speed;
  if (pos >= originalWidth) {
    pos = 0;
  }
  stripe.style.transform = `translateX(${-pos}px)`;
  animationId = requestAnimationFrame(animate);
}

stripeContainer.addEventListener('mouseenter', () => {
  updateWidth();
  if (!animationId) animate();
});
stripeContainer.addEventListener('mouseleave', () => {
  cancelAnimationFrame(animationId);
  animationId = null;
});