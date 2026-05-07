const scentButton = document.querySelector("#scent-button");
const scentResult = document.querySelector("#scent-result");
const productCards = document.querySelectorAll(".product-card");

function recommendScent() {
  const scents = [
    "Rose Velvet — romantic, soft, and floral.",
    "Midnight Amber — warm, elegant, and mysterious.",
    "White Musk — clean, simple, and fresh.",
    "Citrus Bloom — bright, energetic, and cheerful.",
    "Vanilla Noir — sweet, warm, and smooth.",
    "Ocean Mist — fresh, calm, and airy."
  ];

  const randomNumber = Math.floor(Math.random() * scents.length);
  scentResult.textContent = "Your scent match: " + scents[randomNumber];
  scentResult.style.fontWeight = "bold";
  scentResult.style.color = "#8f3f55";
}

if (scentButton) {
  scentButton.addEventListener("click", recommendScent);
}

productCards.forEach(function(card) {
  card.addEventListener("mouseenter", function() {
    card.style.transform = "translateY(-6px)";
  });

  card.addEventListener("mouseleave", function() {
    card.style.transform = "translateY(0)";
  });
});
