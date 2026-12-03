// ============================================================
// EARTHGRIT OFFERS — MANAGE ALL PROMOTIONS HERE
// ============================================================

const OFFERS = [
  
  {
    productId: "energy-bites",
    active: true,
    type: "bundle",
    bundleQuantity: 2,           // ✓ Buy 2 boxes
    bundlePrice: 8,              // ✓ Get them for £8 total
    displayText: "4 bites per box · approx. 150g · £8 for 2 boxes",
    badgeText: "BUNDLE DEAL"
  },

  // Example: Percentage discount
  // {
  //   productId: "protein-bars",
  //   active: true,
  //   type: "percentage",
  //   discount: 20,
  //   displayText: "20% off today",
  //   badgeText: "SALE"
  // },

  // Example: Fixed discount
  // {
  //   productId: "postpartum-delight",
  //   active: true,
  //   type: "fixed",
  //   discount: 10,
  //   minQuantity: 1,
  //   displayText: "Save £10",
  //   badgeText: "LIMITED"
  // }

];

// Helper function to get active offer for a product
function getOffer(productId) {
  return OFFERS.find(o => o.productId === productId && o.active);
}

// Calculate effective price with offer applied
function calculatePrice(productId, quantity, basePrice) {
  const offer = getOffer(productId);
  
  if (!offer) return basePrice * quantity;
  
  if (offer.type === "bundle") {
    // Smart bundle calculation
    const bundles = Math.floor(quantity / offer.bundleQuantity);
    const remainder = quantity % offer.bundleQuantity;
    return (bundles * offer.bundlePrice) + (remainder * basePrice);
  }
  
  if (offer.type === "percentage") {
    return basePrice * quantity * (1 - offer.discount / 100);
  }
  
  if (offer.type === "fixed" && quantity >= (offer.minQuantity || 1)) {
    return (basePrice * quantity) - offer.discount;
  }
  
  return basePrice * quantity;
}

// Get display price per unit (for cart display)
function getUnitPrice(productId, quantity, basePrice) {
  const offer = getOffer(productId);
  
  if (!offer) return basePrice;
  
  if (offer.type === "bundle" && quantity >= offer.bundleQuantity) {
    // Show average price when bundle applies
    const totalPrice = calculatePrice(productId, quantity, basePrice);
    return totalPrice / quantity;
  }
  
  if (offer.type === "percentage") {
    return basePrice * (1 - offer.discount / 100);
  }
  
  if (offer.type === "fixed" && quantity >= (offer.minQuantity || 1)) {
    return (basePrice * quantity - offer.discount) / quantity;
  }
  
  return basePrice;
}

// ============================================================
// CART-WIDE OFFER: ONE PLACE TO CONTROL EVERYTHING
// active: true  = discount + top strip + product banner + cart messages
// active: false = all of it switched off
// ============================================================
const CART_OFFER = {
  active: true,
  minSpend: 50,               // cart must be MORE than this (£)
  percent: 20,
  excludeProductIds: [],      // e.g. ["christmas-hamper"]
  endDate: null,              // e.g. "2026-12-31", or null for no end
  showTopStrip: true,         // gold strip at the very top
  showProductBanner: true     // green banner above the products
};

// Text is built from the numbers above, so you only edit them once.
CART_OFFER.label = CART_OFFER.percent + "% off orders over £" + CART_OFFER.minSpend;

function isCartOfferLive() {
  if (!CART_OFFER.active) return false;
  if (CART_OFFER.endDate &&
      new Date() > new Date(CART_OFFER.endDate + "T23:59:59")) return false;
  return true;
}

// Adds the strip and banner to the page automatically.
(function () {
  function showOffer() {
    if (!isCartOfferLive()) return;

    var endText = CART_OFFER.endDate
      ? " Ends " + new Date(CART_OFFER.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + "."
      : "";

    var css = document.createElement("style");
    css.textContent =
      ".offer-strip{background:#c9973a;color:#fff;text-align:center;padding:9px 14px;font-size:.88rem;font-weight:600;font-family:Inter,sans-serif;}" +
      ".offer-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#e8f5e2;border:2px solid #2d5a27;border-radius:14px;padding:16px 20px;margin-bottom:28px;}" +
      ".offer-banner strong{display:block;font-family:'Playfair Display',serif;font-size:1.25rem;color:#2d5a27;}" +
      ".offer-banner span{font-size:.9rem;color:#3c6b36;}" +
      ".offer-tag{background:#c9973a;color:#fff;border-radius:50px;padding:6px 14px;font-size:.78rem;font-weight:700;white-space:nowrap;}";
    document.head.appendChild(css);

    if (CART_OFFER.showTopStrip) {
      var strip = document.createElement("div");
      strip.className = "offer-strip";
      strip.textContent = "🎁 " + CART_OFFER.label + " – applied automatically at checkout" + endText;
      document.body.insertBefore(strip, document.body.firstChild);
    }

    if (CART_OFFER.showProductBanner) {
      var grid = document.getElementById("pg");
      if (grid) {
        var banner = document.createElement("div");
        banner.className = "offer-banner";
        banner.innerHTML =
          "<div><strong>Spend over £" + CART_OFFER.minSpend + " and get " + CART_OFFER.percent + "% off</strong>" +
          "<span>Applied automatically in your bag – no code needed." + endText + "</span></div>" +
          "<div class='offer-tag'>AUTOMATIC DISCOUNT</div>";
        grid.parentNode.insertBefore(banner, grid);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showOffer);
  } else {
    showOffer();
  }
})();