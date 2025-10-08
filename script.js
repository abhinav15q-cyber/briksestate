const properties = [
  {
    id: 1,
    title: "Vardhman Empire Estate",
    type: "appartments",
    city: "Jaipur",
    price: 2500000,
    area: "446 - 926 sq.ft",
    beds: 2,
    image: "https://housing-images.n7net.in/4f2250e8/ae50f1938f53a4c197d46e3f03b8b788/v0/fs/vardhman_empire_estate-mahapura-jaipur-vardhman_group.jpeg",
    desc: "Mahapura, Ajmer Road, Ajmer Road, Jaipur"
  },
  {
    id: 2,
    title: "Vardhman Kings Court",
    type: "apartment",
    city: "jaipur",
    price: 7500000,
    area: "1190 - 2380 sq.ft",
    beds: 2,
    image: "https://housing-images.n7net.in/4f2250e8/c16f932a4b1997f6014f1ad5e941e96e/v0/fs-large/vardhman_kings_court-vaishali_nagar_6-jaipur-vardhman_group.jpeg",
    desc: "Gandhi Path West, Vaishali Nagar, NH - 8 Jaipur, Jaipur."
  },
  {
    id: 3,
    title: "Kedia The Sezasthan",
    type: "house",
    city: "jaipur",
    price: 6500000,
    area: "1350 - 3200 sq.ft",
    beds: 3,
    image: "https://housing-images.n7net.in/4f2250e8/84025cafc7978253e7abf2f97900c28c/v0/large/kedia_the_sezasthan-ajmer_road-jaipur-kedia_real_estate_limited_liability_partnership.jpeg",
    desc: "Ajmer Road, NH - 8 Jaipur, Jaipur."
  },
  {
    id: 4,
    title: "Shri Ratnam Ekam Villa",
    type: "villa",
    city: "jaipur",
    price: 20000000,
    area: "3042 - 5127 sq.ft",
    beds: 4,
    image: "https://housing-images.n7net.in/4f2250e8/b9e9ce2e658a3796dcfa542f3ed28071/v0/large/shri_ratnam_ekam_villa-mansarovar_jaipur-jaipur-shri_ratnam_builders.jpeg",
    desc: "Mansarovar, NH - 8 Jaipur, Jaipur"
  },
  {
    id: 5,
    title: "Dhyanam Villas",
    type: "villas",
    city: "udaipur",
    price: 8000000,
    area: "1100 - 3726 sq.ft",
    beds: 4,
    image: "https://housing-images.n7net.in/012c1500/c177f19b7f63509e8d33a4d44704a7a3/v0/fs.jpeg",
    desc: "Near Debari Power House Airport Road, Udaipu"
  }
];

const list = document.getElementById("property-list");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

function showProperties(data) {
  list.innerHTML = "";
  data.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.city} • ${p.area} • ${p.beds} Beds</p>
        <p class="price">₹${p.price.toLocaleString("en-IN")}</p>
        <button class="btn" onclick="openModal(${p.id})">View</button>
      </div>`;
    list.appendChild(card);
  });
}

showProperties(properties);

// Filters
document.getElementById("filter-btn").addEventListener("click", applyFilter);
document.getElementById("sort").addEventListener("change", applyFilter);

function applyFilter() {
  const q = document.getElementById("search").value.toLowerCase();
  const type = document.getElementById("filter-type").value;
  const min = parseInt(document.getElementById("min-price").value || "0");
  const max = parseInt(document.getElementById("max-price").value || "99999999");
  const sort = document.getElementById("sort").value;

  let results = properties.filter(p => {
    const matchQ = (p.title + p.city).toLowerCase().includes(q);
    const matchType = type === "all" ? true : p.type === type;
    const matchPrice = p.price >= min && p.price <= max;
    return matchQ && matchType && matchPrice;
  });

  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);

  showProperties(results);
}

// Modal
function openModal(id) {
  const p = properties.find(x => x.id === id);
  const modal = document.getElementById("modal");
  modal.style.display = "flex";
  document.getElementById("modal-img").src = p.image;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-city").textContent = p.city;
  document.getElementById("modal-price").textContent = "₹" + p.price.toLocaleString("en-IN");
  document.getElementById("modal-area").textContent = p.area;
  document.getElementById("modal-beds").textContent = `${p.beds} Bedrooms`;
  document.getElementById("modal-desc").textContent = p.desc;
}
document.getElementById("close").addEventListener("click", () => document.getElementById("modal").style.display = "none");
document.getElementById("modal").addEventListener("click", e => { if (e.target.id === "modal") document.getElementById("modal").style.display = "none"; });

window.addEventListener("load", () => {
  document.getElementById("slideText").classList.add("active");
});
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add(sender === "user" ? "user-message" : "bot-message");
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* =====================================================
   🧠 REAL ESTATE CHATBOT (SMART VERSION)
   ===================================================== */

const chatIcon = document.getElementById("chatbot-icon");
const chatPopup = document.getElementById("chatbot-popup");
const closeChat = document.getElementById("close-chat");

if (chatIcon && chatPopup && sendBtn && chatInput && chatBody && closeChat) {

  // Open chatbot
  chatIcon.addEventListener("click", () => {
    chatPopup.style.display = "flex";
    chatIcon.style.display = "none";
  });

  // Close chatbot
  closeChat.addEventListener("click", () => {
    chatPopup.style.display = "none";
    chatIcon.style.display = "flex";
  });

  // Handle chatbot replies
  function botReply(message) {
    const msg = message.toLowerCase();

    // 1️⃣ Greeting
    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello 👋! How can I assist you with properties today?";
    }

    // 2️⃣ City-based search (example: "show properties in jaipur")
    const cityMatch = properties.filter(p => msg.includes(p.city.toLowerCase()));

    // Extract budget number from message (like "under 5000000")
    const priceMatch = msg.match(/\d+/g);
    const maxBudget = priceMatch ? parseInt(priceMatch.join("")) : null;

    let results = cityMatch;

    if (maxBudget && cityMatch.length > 0) {
      results = cityMatch.filter(p => p.price <= maxBudget);
    }

    if (results.length > 0) {
      addMessage(`Here are some properties I found:`, "bot");

      results.slice(0, 3).forEach(p => {
        const info = `${p.title} • ₹${p.price.toLocaleString("en-IN")} • ${p.city}`;
        addMessage(info, "bot");
      });
      return "Would you like to see more details?";
    }

    // 3️⃣ Property type query (like "show villas" or "apartments")
    const type = ["villa", "villas", "apartment", "house"];
    const typeMatch = type.find(t => msg.includes(t));

    if (typeMatch) {
      const typeResults = properties.filter(p => p.type.includes(typeMatch));
      if (typeResults.length > 0) {
        addMessage(`Here are some ${typeMatch}s:`, "bot");
        typeResults.slice(0, 3).forEach(p => {
          const info = `${p.title} • ₹${p.price.toLocaleString("en-IN")} • ${p.city}`;
          addMessage(info, "bot");
        });
        return "Would you like me to filter them by city or price?";
      }
    }

    // 4️⃣ Budget-only question
    if (msg.includes("budget") || msg.includes("price")) {
      return "Please tell me your preferred city and budget range.";
    }

    // 5️⃣ Default fallback
    return "I'm still learning 🤖 — try asking like: 'Show villas in Jaipur under 1 crore'";
  }

  // Handle send button
  sendBtn.addEventListener("click", () => {
    const userMsg = chatInput.value.trim();
    if (!userMsg) return;

    addMessage(userMsg, "user");
    chatInput.value = "";

    setTimeout(() => {
      const reply = botReply(userMsg);
      addMessage(reply, "bot");
    }, 600);
  });
}
