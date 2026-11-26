
const foods = [
  {
    id: 1,
    emoji: "🍳",
    image: "https://images.unsplash.com/photo-1494597706938-de2cd7341979?auto=format&fit=crop&w=900&q=85",
    en: "Spicy Omelette",
    hi: "मसालेदार ऑमलेट",
    descEn: "Fluffy omelette with onion, tomato and spices.",
    descHi: "प्याज, टमाटर और मसालों वाला स्वादिष्ट ऑमलेट।",
    price: 15
  },
  {
    id: 2,
    emoji: "🥚",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Anda%20bujiya.jpg?width=900",
    en: "Spicy Egg Bhurji",
    hi: "मसालेदार अंडा भुर्जी",
    descEn: "Spicy scrambled eggs with onion and tomato.",
    descHi: "प्याज और टमाटर के साथ मसालेदार अंडा भुर्जी।",
    price: 15
  },
  {
    id: 3,
    emoji: "🍳",
    image: "https://images.unsplash.com/photo-1574784249234-27610e31b322?auto=format&fit=crop&w=900&q=85",
    en: "Spicy Fried Egg",
    hi: "मसालेदार फ्राई अंडा",
    descEn: "Fried egg seasoned with delicious spices.",
    descHi: "स्वादिष्ट मसालों के साथ फ्राई किया हुआ अंडा।",
    price: 15
  },
  {
    id: 4,
    emoji: "🥚",
    image: "https://images.unsplash.com/photo-1710445458303-f1874273fd3b?auto=format&fit=crop&w=900&q=85",
    en: "Masala Dry Poach",
    hi: "मसालेदार सूखा पोच",
    descEn: "Dry-style poached egg with Indian spices.",
    descHi: "भारतीय मसालों के साथ सूखा पोच।",
    price: 15
  },
  {
    id: 5,
    emoji: "🥚",
    image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=900&q=85",
    en: "Boiled Eggs (2 pcs)",
    hi: "उबले अंडे (2 पीस)",
    descEn: "Fresh and protein-rich boiled eggs.",
    descHi: "ताजे और प्रोटीन से भरपूर उबले अंडे।",
    price: 10
  },
  {
    id: 6,
    emoji: "🥚",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=85",
    en: "Raw Egg",
    hi: "कच्चा अंडा",
    descEn: "Fresh raw egg.",
    descHi: "ताजा कच्चा अंडा।",
    price: 10
  },
  {
    id: 7,
    emoji: "🍛",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=900&q=85",
    en: "Spicy Wet Poach",
    hi: "मसालेदार गीला पोच",
    descEn: "Poached egg served with spicy gravy.",
    descHi: "मसालेदार ग्रेवी के साथ गीला पोच।",
    price: 15
  }
];

let language = "en";
let cart = [];

let orders = JSON.parse(localStorage.getItem("eggpoint-orders") || "[]");

const SELLER_WHATSAPP = "919263192083";
const SELLER_PHONE = "+919263192083";

const $ = id => document.getElementById(id);
const money = amount => "₹" + amount;

const nameOf = food => language === "en" ? food.en : food.hi;
const descriptionOf = food => language === "en" ? food.descEn : food.descHi;

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2200);
}

function renderLanguage() {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en]").forEach(element => {
    element.textContent = element.dataset[language];
  });

  $("language-btn").textContent = language === "en" ? "हिंदी" : "English";

  $("search-input").placeholder =
    language === "en" ? "Search food..." : "खाना खोजें...";

  $("customer-name").placeholder =
    language === "en" ? "Enter your name" : "अपना नाम लिखें";

  $("customer-phone").placeholder =
    language === "en"
      ? "Enter your 10-digit mobile number"
      : "अपना 10 अंकों का मोबाइल नंबर लिखें";

  renderFoods();
  renderCart();
  renderOrders();
  updatePaymentInfo();
}

function renderFoods() {
  const query = $("search-input").value.trim().toLowerCase();

  const filtered = foods.filter(food =>
    food.en.toLowerCase().includes(query) ||
    food.hi.toLowerCase().includes(query)
  );

  $("food-list").innerHTML = filtered.map(food => `
    <article class="food-card">
      <div class="food-visual">
        <img
          src="${food.image}"
          alt="${nameOf(food)}"
          loading="lazy"
          onerror="this.outerHTML='<div class=\\'food-emoji-fallback\\'>${food.emoji}</div>'"
        >
      </div>

      <div class="food-info">
        <h3>${nameOf(food)}</h3>
        <p>${descriptionOf(food)}</p>

        <div class="food-bottom">
          <span class="price">
            ${money(food.price)} / ${language === "en" ? "piece" : "पीस"}
          </span>

          <button class="add-btn" data-add="${food.id}">
            ${language === "en" ? "Add to Cart" : "कार्ट में डालें"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  $("no-results").hidden = filtered.length !== 0;

  if (filtered.length === 0) {
    $("no-results").textContent =
      language === "en" ? "No food found." : "कोई खाना नहीं मिला।";
  }
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  $("cart-count").textContent = count;
  $("cart-total").textContent = money(total);

  if (!cart.length) {
    $("cart-items").innerHTML = `
      <p class="muted">
        ${language === "en" ? "Your cart is empty." : "आपका कार्ट खाली है।"}
      </p>
    `;
    return;
  }

  $("cart-items").innerHTML = cart.map(item => `
    <div class="cart-row">
      <span class="item-emoji">${item.emoji}</span>

      <span class="item-name">
        <strong>${nameOf(item)}</strong><br>
        <small>${money(item.price)} each</small>
      </span>

      <span class="qty">
        <button data-minus="${item.id}">−</button>
        ${item.quantity}
        <button data-plus="${item.id}">+</button>
      </span>
    </div>
  `).join("");
}

function renderDashboard() {
  $("orders-count").textContent = orders.length;

  $("sales-total").textContent = money(
    orders.reduce((sum, order) => sum + order.total, 0)
  );

  renderOrders();
}

function renderOrders() {
  if (!orders.length) {
    $("orders-list").innerHTML = `
      <p class="muted">
        ${language === "en" ? "No orders yet." : "अभी कोई ऑर्डर नहीं है।"}
      </p>
    `;
    return;
  }

  $("orders-list").innerHTML = orders.slice().reverse().map(order => `
    <div class="order-row">
      <div>
        <strong>#${order.id} · ${order.customer}</strong>
        <small>
          ${order.phone || ""} · ${order.items} · ${order.payment} · ${order.date}
        </small>
      </div>
      <strong class="price">${money(order.total)}</strong>
    </div>
  `).join("");
}

function updatePaymentInfo() {
  const method = $("payment-method").value;

  const messages = {
    Cash: {
      en: "Cash payment: Pay when you receive your order.",
      hi: "कैश भुगतान: ऑर्डर मिलने पर पैसे दें।"
    },
    "Google Pay": {
      en: "Google Pay selected. Online payment is not active in this demo.",
      hi: "Google Pay चुना गया है। इस डेमो में ऑनलाइन भुगतान चालू नहीं है।"
    },
    PhonePe: {
      en: "PhonePe selected. Online payment is not active in this demo.",
      hi: "PhonePe चुना गया है। इस डेमो में ऑनलाइन भुगतान चालू नहीं है।"
    },
    Paytm: {
      en: "Paytm selected. Online payment is not active in this demo.",
      hi: "Paytm चुना गया है। इस डेमो में ऑनलाइन भुगतान चालू नहीं है।"
    }
  };

  $("payment-info").textContent = messages[method][language];
}

$("food-list").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const food = foods.find(item => item.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === food.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...food, quantity: 1});
  }

  renderCart();

  showToast(
    language === "en" ? "Added to cart!" : "कार्ट में जोड़ दिया गया!"
  );
});

$("cart-items").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");

  if (plus) {
    const item = cart.find(row => row.id === Number(plus.dataset.plus));
    item.quantity++;
  }

  if (minus) {
    const id = Number(minus.dataset.minus);
    const item = cart.find(row => row.id === id);

    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(row => row.id !== id);
    }
  }

  renderCart();
});

function searchFood() {
  renderFoods();
}

$("search-btn").addEventListener("click", searchFood);
$("search-input").addEventListener("input", searchFood);

$("voice-btn").addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    $("voice-status").textContent =
      language === "en"
        ? "Voice search is not supported. Try Chrome."
        : "Voice Search उपलब्ध नहीं है। Chrome में कोशिश करें।";
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = language === "en" ? "en-IN" : "hi-IN";
  recognition.interimResults = false;

  $("voice-status").textContent =
    language === "en" ? "Listening..." : "सुन रही हूँ...";

  recognition.onresult = event => {
    $("search-input").value = event.results[0][0].transcript;
    renderFoods();

    $("voice-status").textContent =
      (language === "en" ? "Searching: " : "खोज रहे हैं: ") +
      $("search-input").value;
  };

  recognition.onerror = () => {
    $("voice-status").textContent =
      language === "en"
        ? "Could not recognize speech. Try again."
        : "आवाज़ समझ नहीं आई। दोबारा कोशिश करें।";
  };

  recognition.start();
});

$("language-btn").addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  renderLanguage();
});

$("payment-method").addEventListener("change", updatePaymentInfo);

function sendOrder(channel) {
  const customer = $("customer-name").value.trim();
  const phone = $("customer-phone").value.trim();

  if (!cart.length) {
    showToast(
      language === "en" ? "Your cart is empty." : "आपका कार्ट खाली है।"
    );
    return;
  }

  if (!customer) {
    showToast(
      language === "en" ? "Please enter your name." : "कृपया अपना नाम लिखें।"
    );
    $("customer-name").focus();
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast(
      language === "en"
        ? "Enter a valid 10-digit mobile number."
        : "सही 10 अंकों का मोबाइल नंबर लिखें।"
    );
    $("customer-phone").focus();
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const orderItems = cart.map(item =>
    `${nameOf(item)} x ${item.quantity} = ${money(item.price * item.quantity)}`
  ).join("\n");

  const payment = $("payment-method").value;

  const order = {
    id: Date.now().toString().slice(-6),
    customer,
    phone,
    items: orderItems,
    total,
    payment,
    paymentStatus: payment === "Cash" ? "Pay on Delivery" : "Pending",
    date: new Date().toLocaleString()
  };

  const message =
`🥚 EGGPOINT - NEW ORDER

Order ID: #${order.id}

Customer Name: ${customer}
Customer Mobile: ${phone}

ORDER DETAILS:
${orderItems}

Total Amount: ${money(total)}
Payment Method: ${payment}
Payment Status: ${order.paymentStatus}

Thank you for ordering from EggPoint!`;

  orders.push(order);
  localStorage.setItem("eggpoint-orders", JSON.stringify(orders));

  renderDashboard();

  if (channel === "whatsapp") {
    const whatsappURL =
      `https://wa.me/${SELLER_WHATSAPP}?text=${encodeURIComponent(message)}`;

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (!whatsappWindow) {
      window.location.href = whatsappURL;
    }
  } else {
    const smsURL =
      `sms:${SELLER_PHONE}?body=${encodeURIComponent(message)}`;

    window.location.href = smsURL;
  }

  cart = [];
  renderCart();

  $("customer-name").value = "";
  $("customer-phone").value = "";

  showToast(
    language === "en"
      ? "Order saved! Please send the message."
      : "ऑर्डर सेव हो गया! कृपया मैसेज Send करें।"
  );
}

$("whatsapp-order").addEventListener("click", () => {
  sendOrder("whatsapp");
});

$("sms-order").addEventListener("click", () => {
  sendOrder("sms");
});

$("year").textContent = new Date().getFullYear();

renderLanguage();
renderCart();
renderDashboard();
