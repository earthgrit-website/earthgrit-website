/* ============================================================
   EarthGrit – cart.js
   Handles: cart state, rendering, checkout validation,
            Stripe payment, WhatsApp order

   To change the Firebase endpoint: update CHECKOUT_API_URL
   To change WhatsApp number: update WHATSAPP_NUMBER
============================================================ */

var CHECKOUT_API_URL = 'https://api-vzhrfgyteq-uc.a.run.app/createStripeSession';
var WHATSAPP_NUMBER  = '447344445351';

var cart = [];

/* ---------- Discount Codes ---------- */

var APPROVED_CODES_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTbuWN5ED2ghCJv7BE1AvMj7MHUu4FsZEdBm5qjZZBDoziEr59t5hMlXWy3wxw-3OKTFBF6cFWO7kc1/pub?gid=223784857&single=true&output=csv';


var approvedDiscountCodes = [];
var appliedDiscount = null;

async function loadApprovedDiscountCodes() {
  try {
    var res = await fetch(APPROVED_CODES_CSV_URL);
    var csv = await res.text();

    console.log('Raw CSV:', csv);

    var lines = csv.trim().split(/\r?\n/).filter(Boolean);

    if (!lines.length) {
      approvedDiscountCodes = [];
      return;
    }

    var headers = lines[0].split(',').map(function(h) {
      return String(h).replace(/^"|"$/g, '').trim();
    });

    approvedDiscountCodes = lines.slice(1).map(function(line) {
      var values = line.split(',').map(function(v) {
        return String(v).replace(/^"|"$/g, '').trim();
      });

      var obj = {};
      headers.forEach(function(header, i) {
        obj[header] = values[i] || '';
      });
      return obj;
    });

    console.log('Parsed approved codes:', approvedDiscountCodes);
  } catch (err) {
    console.error('Failed to load approved discount codes:', err);
    approvedDiscountCodes = [];
  }
}



function applyDiscountCode() {
  var input = document.getElementById('discount-code-input');
  var msg = document.getElementById('discount-code-message');
  if (!input || !msg) return;

  var code = input.value.trim().toUpperCase();

  if (!code) {
    appliedDiscount = null;
    msg.textContent = 'Please enter a discount code.';
    msg.style.color = '#c0392b';
    renderCart();
    return;
  }




var match = approvedDiscountCodes.find(function(item) {
  var sheetCode = String(item['Discount Code'] || item['Code'] || '').trim().toUpperCase();
  var sheetStatus = String(item['Status'] || '').trim().toLowerCase();
  var sheetActive = String(item['Active'] || '').trim().toLowerCase();

  var statusOk = !sheetStatus || sheetStatus === 'approved';
  var activeOk = !sheetActive || sheetActive === 'yes' || sheetActive === 'true' || sheetActive === 'active';

  return sheetCode === code && statusOk && activeOk;
});



  if (!match) {
    appliedDiscount = null;
    msg.textContent = 'Invalid or inactive discount code.';
    msg.style.color = '#c0392b';
    renderCart();
    return;
  }

  appliedDiscount = {
    code: code,
    referralId: match['Referral ID'] || '',
    referralLink: match['Referral Link'] || '',
    discountPercent: 10
  };

  msg.textContent = 'Code applied successfully: 10% off.';
  msg.style.color = '#2d5a27';
  renderCart();
}

function getCartSubtotal() {
  return cart.reduce(function(sum, item) {
    return sum + calculatePrice(item.id, item.qty, item.priceNow);
  }, 0);
}

function getCartOfferDiscount(subtotal) {
  if (!isCartOfferLive()) return 0;
  if (subtotal <= CART_OFFER.minSpend) return 0;

  var eligible = cart.reduce(function(sum, item) {
    if (CART_OFFER.excludeProductIds.indexOf(item.id) !== -1) return sum;
    return sum + calculatePrice(item.id, item.qty, item.priceNow);
  }, 0);

  return eligible * (CART_OFFER.percent / 100);
}


function getDiscountAmount(subtotal) {
  var codeDiscount = appliedDiscount
    ? subtotal * (appliedDiscount.discountPercent / 100)
    : 0;
  return Math.max(codeDiscount, getCartOfferDiscount(subtotal));
}

function getCartPricing() {
  var subtotal = getCartSubtotal();
  var offerDiscount = getCartOfferDiscount(subtotal);
  var codeDiscount = appliedDiscount
    ? subtotal * (appliedDiscount.discountPercent / 100)
    : 0;
  var discountAmount = Math.max(offerDiscount, codeDiscount);

  return {
    subtotal: subtotal,
    discountAmount: discountAmount,
    offerApplied: offerDiscount > 0 && offerDiscount >= codeDiscount,
    total: subtotal - discountAmount
  };
}

/* ---------- Add / Remove ---------- */

function addToCart(id, qty) {
  const p  = PRODUCTS.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty += qty;
  else cart.push({ ...p, qty });
  renderCart();
  updateCount();
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  renderCart();
  updateCount();
}

/* ---------- Render Cart List ---------- */

function renderCart() {
  const list = document.getElementById('cart-list');

  if (!cart.length) {
    list.innerHTML = '<p style="color:#888;text-align:center;padding:20px">Your bag is empty</p>';
    return;
  }

  const rows = cart.map(i => {
    const offer       = getOffer(i.id);
    const unitPrice   = getUnitPrice(i.id, i.qty, i.priceNow);
    const subtotal    = calculatePrice(i.id, i.qty, i.priceNow);
    const hasDiscount = offer && (
      (offer.type === 'bundle'     && i.qty >= offer.minQuantity) ||
      (offer.type === 'percentage') ||
      (offer.type === 'fixed'      && i.qty >= (offer.minQuantity || 1))
    );

    const thumb = i.images ? i.images[0] : (i.image || '');

    return `<div class="ci">
      ${thumb ? `<img src="${thumb}" alt="${i.name}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;flex-shrink:0;margin-right:10px;">` : ''}
      <div class="ci-name">
        ${i.name}<br>
        <small>${i.qty} x ${i.unit}</small>
        ${hasDiscount ? `<br><small style="color:#c9973a;font-weight:600">✨ ${offer.displayText} applied</small>` : ''}
      </div>

      <div class="ci-right">
        ${hasDiscount && unitPrice !== i.priceNow
          ? `<span style="text-decoration:line-through;color:#999;font-size:.9rem;margin-right:8px">£${(i.priceNow * i.qty).toFixed(2)}</span>`
          : ''}
        <strong>£${subtotal.toFixed(2)}</strong>
        <button onclick="removeFromCart('${i.id}')">×</button>
      </div>
    </div>`;
  }).join('');

  const pricing = getCartPricing();
  const grandTotal = pricing.total;

  const hasHamper = cart.some(function(item) {
    return item.id === "christmas-hamper";
  });

  const deliveryBar = hasHamper
    ? `
      <div class="dbar-wrap">
        <div class="dbar-msg">
          Hamper delivery is charged separately, including Milton Keynes.
          Free-delivery thresholds do not apply to this order.
          The delivery charge will be shown in Stripe before payment.
          Pickup is free.
        </div>
      </div>
    `
    : `
      <div class="dbar-wrap">
        <div class="dbar-msg">
          Delivery: MK £1.99, free on orders of £20 or more.
          Outside MK £3.99, free on orders of £40 or more.
          Thresholds apply after discounts.
          Pickup is free.
          Any delivery charge will be shown in Stripe before payment.
        </div>
      </div>
    `;

   const offerBar = isCartOfferLive()
    ? (pricing.subtotal > CART_OFFER.minSpend
        ? `<div class="dbar-wrap dbar-done">🎉 ${CART_OFFER.label} applied!</div>`
        : `<div class="dbar-wrap"><div class="dbar-msg">Spend <strong>£${(CART_OFFER.minSpend - pricing.subtotal + 0.01).toFixed(2)}</strong> more for ${CART_OFFER.percent}% off your order 🎁</div></div>`)
    : '';

  const discountRow = pricing.discountAmount > 0
    ? `<div class="ctotal" style="color:#2d5a27;">${
        pricing.offerApplied
          ? CART_OFFER.label
          : 'Discount (' + appliedDiscount.code + ')'
      }: <strong>-£${pricing.discountAmount.toFixed(2)}</strong></div>`
    : '';

  list.innerHTML =
    rows +
    offerBar +
    deliveryBar +
    discountRow +
    `<div class="ctotal">Items total, excluding delivery: <strong>£${grandTotal.toFixed(2)}</strong></div>`;
}


/* ---------- Cart Count Badge ---------- */

function updateCount() {
  const c  = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cart-count');
  el.textContent = c;
  el.className   = c > 0 ? 'cart-count show' : 'cart-count';
}

/* ---------- Open / Close Modal ---------- */

function openCart()  { document.getElementById('cart-modal').classList.add('open'); }
function closeCart() { document.getElementById('cart-modal').classList.remove('open'); }

/* ---------- Shared Form Values & Validation ---------- */

function getFormValues() {
  return {
    n:  document.getElementById('cust-name').value.trim(),
    e:  document.getElementById('cust-email').value.trim(),
    ph: document.getElementById('cust-phone').value.trim(),
    ad: document.getElementById('cust-address').value.trim(),
    pc: document.getElementById('cust-postcode').value.trim(),
    nt: document.getElementById('cust-note').value.trim(),
    dm: (document.querySelector('input[name="delivery"]:checked') || {}).value || 'delivery'
  };
}

function showError(fieldId, msg) {
  var field = document.getElementById(fieldId);
  var existing = field.parentNode.querySelector('.ferr');
  if (existing) existing.remove();
  var err = document.createElement('div');
  err.className = 'ferr';
  err.textContent = msg;
  field.parentNode.appendChild(err);
  field.style.borderColor = '#c0392b';
  field.focus();
}

function clearErrors() {
  document.querySelectorAll('.ferr').forEach(function(e){ e.remove(); });
  document.querySelectorAll('.modal input, .modal textarea').forEach(function(f){ f.style.borderColor = ''; });
}

function validateForm(v) {
  clearErrors();
  if (cart.length === 0) {
    var msg = document.createElement('div');
    msg.className = 'ferr';
    msg.style.textAlign = 'center';
    msg.textContent = 'Your bag is empty!';
    document.getElementById('cart-list').appendChild(msg);
    return false;
  }
  if (!v.n)  { showError('cust-name',     'Please enter your full name'); return false; }
  if (!v.e)  { showError('cust-email',    'Please enter your email address'); return false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.e)) { showError('cust-email', 'Please enter a valid email address'); return false; }
  if (!/^[0-9]{9,11}$/.test(v.ph.replace(/\s+/g,''))) { showError('cust-phone', 'Enter a valid UK number (9–11 digits after +44)'); return false; }
  if (!v.ad) { showError('cust-address',  'Please enter your delivery address'); return false; }
  if (!v.pc) { showError('cust-postcode', 'Please enter your postcode'); return false; }
  return true;
}

/* ---------- Stripe Card Checkout ---------- */

function validateAndCheckout() {
  const v = getFormValues();
  if (!validateForm(v)) return;

const items = cart.map(i => ({
  id:    i.id,
  name:  i.name,
  qty:   i.qty,
  label: i.qty + ' ' + i.unit,
  price: calculatePrice(i.id, i.qty, i.priceNow)
}));

  const pricing = getCartPricing();
  const total = pricing.total;

  const data = {
    orderId:        'EG-' + Date.now(),
    deliveryMethod: v.dm,
    customer: { name: v.n, email: v.e, phone: '+44' + v.ph, address: v.ad, postcode: v.pc, note: v.nt },
    items:          items,
    total:          parseFloat(total.toFixed(2)),
    referralUsed:   appliedDiscount ? appliedDiscount.referralId : null,
    discountCode:   appliedDiscount ? appliedDiscount.code : null,
    discountAmount: parseFloat(pricing.discountAmount.toFixed(2)),
    timestamp:      new Date().toISOString()
  };

  fetch(CHECKOUT_API_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data)
  })
  .then(res  => res.json())
  .then(resp => {
    if (resp && resp.url) {
      window.location.href = resp.url;
    } else {
      console.error('Unexpected response:', resp);
      alert('Sorry, could not start the payment. Please try again.');
    }
  })
  .catch(err => {
    console.error('Payment API error:', err);
    alert('Sorry, could not reach the payment server. Please try again.');
  });
}

/* ---------- WhatsApp Order ---------- */

function validateAndWhatsApp() {
  if (!hamperPriceIsReady()) return;

  const v = getFormValues();
  if (!validateForm(v)) return;

  const pricing = getCartPricing();

  const containsHamper = cart.some(function(item) {
    return item.id === "christmas-hamper";
  });

  const deliveryNote =
    v.dm === "pickup"
      ? "Pickup: free."
      : containsHamper
        ? "Hamper delivery is charged separately, including MK. Please confirm the delivery fee and final total."
        : "Delivery: MK £1.99 under £20, otherwise free. Outside MK £3.99 under £40, otherwise free. Thresholds apply after discounts. Please confirm the final total.";

  const lines = [
    "Hi! New order from " + v.n,
    "",
    ...cart.map(function(item) {
      return item.qty + " x " + item.name;
    }),
    "",
    "Items subtotal: £" + pricing.subtotal.toFixed(2),
    ...(appliedDiscount
      ? [
          "Discount code: " + appliedDiscount.code,
          "Discount: -£" + pricing.discountAmount.toFixed(2)
        ]
      : []),
    "Items total, excluding delivery: £" + pricing.total.toFixed(2),
    "Delivery method: " + v.dm,
    deliveryNote,
    "",
    "Phone: +44" + v.ph,
    "Email: " + v.e,
    "Postcode: " + v.pc,
    "Address: " + v.ad,
    ...(v.nt ? ["Order notes: " + v.nt] : [])
  ];

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(lines.join("\n")),
    "_blank"
  );
}

document.addEventListener('DOMContentLoaded', function () {
  loadApprovedDiscountCodes();
});

/* Block hamper checkout if its selling price is not configured. */

function hamperPriceIsReady() {
  const containsHamper = cart.some(function(item) {
    return item.id === "christmas-hamper";
  });

  if (!containsHamper) return true;

  const hamper = PRODUCTS.find(function(product) {
    return product.id === "christmas-hamper";
  });

  if (
    !hamper ||
    typeof hamper.priceNow !== "number" ||
    !Number.isFinite(hamper.priceNow) ||
    hamper.priceNow <= 0
  ) {
    alert(
      "This hamper is not available to order yet. Please contact EarthGrit."
    );
    return false;
  }

  return true;
}

const originalValidateAndCheckout = validateAndCheckout;

validateAndCheckout = function() {
  if (!hamperPriceIsReady()) return;
  return originalValidateAndCheckout();
};