/* ═══════════════════════════════════════════════════════════════
   LuxeStay — Hotel Booking Chatbot
   Full state-machine driven conversational booking engine
   ═══════════════════════════════════════════════════════════════ */

// ─── Hotel Data ────────────────────────────────────────────────
const CITIES = [
  { name: 'Paris', emoji: '🇫🇷', icon: '🗼' },
  { name: 'New York', emoji: '🇺🇸', icon: '🗽' },
  { name: 'Tokyo', emoji: '🇯🇵', icon: '⛩️' },
  { name: 'Dubai', emoji: '🇦🇪', icon: '🏜️' },
  { name: 'London', emoji: '🇬🇧', icon: '🎡' },
  { name: 'Maldives', emoji: '🇲🇻', icon: '🏝️' },
  { name: 'India', emoji: '🇮🇳', icon: '🕌' },
];

const HOTELS = {
  Paris: [
    { name: 'Le Grand Lumière', stars: 5, price: 320, emoji: '✨', amenities: ['Spa', 'Pool', 'Restaurant', 'Bar', 'WiFi'], desc: 'Iconic luxury on the Champs-Élysées with panoramic city views.' },
    { name: 'Château des Rêves', stars: 5, price: 450, emoji: '🏰', amenities: ['Spa', 'Garden', 'Michelin Restaurant', 'Concierge', 'WiFi'], desc: 'A restored 18th-century château offering timeless Parisian elegance.' },
    { name: 'Hôtel Parisien', stars: 4, price: 195, emoji: '🌹', amenities: ['Restaurant', 'Bar', 'WiFi', 'Gym'], desc: 'Boutique charm in the heart of Le Marais with rooftop terrace.' },
  ],
  'New York': [
    { name: 'The Manhattan Elite', stars: 5, price: 380, emoji: '🌃', amenities: ['Spa', 'Pool', 'Rooftop Bar', 'Gym', 'WiFi'], desc: 'Sky-high luxury with breathtaking views of Central Park.' },
    { name: 'Brooklyn Heights Hotel', stars: 4, price: 210, emoji: '🌉', amenities: ['Restaurant', 'Bar', 'WiFi', 'Gym', 'Co-work'], desc: 'Trendy waterfront retreat with Manhattan skyline views.' },
    { name: 'Central Park Suites', stars: 5, price: 420, emoji: '🌳', amenities: ['Spa', 'Butler Service', 'Restaurant', 'Limo', 'WiFi'], desc: 'Ultra-premium suites steps from Central Park, with personal butler.' },
  ],
  Tokyo: [
    { name: 'Sakura Imperial', stars: 5, price: 290, emoji: '🌸', amenities: ['Onsen', 'Spa', 'Japanese Garden', 'Restaurant', 'WiFi'], desc: 'Traditional meets modern with private onsen and Zen gardens.' },
    { name: 'Tokyo Sky Hotel', stars: 4, price: 175, emoji: '🏙️', amenities: ['Restaurant', 'Bar', 'Gym', 'WiFi', 'City Tours'], desc: 'Contemporary tower hotel with 360° views of the Tokyo skyline.' },
    { name: 'Zen Garden Resort', stars: 5, price: 350, emoji: '🍃', amenities: ['Onsen', 'Tea Ceremony', 'Spa', 'Garden', 'WiFi'], desc: 'Secluded ryokan-style resort offering authentic Japanese wellness.' },
  ],
  Dubai: [
    { name: 'The Palm Oasis', stars: 5, price: 410, emoji: '🌴', amenities: ['Private Beach', 'Pool', 'Spa', 'Water Sports', 'WiFi'], desc: 'Beachfront paradise on Palm Jumeirah with private cabanas.' },
    { name: 'Desert Crown Hotel', stars: 5, price: 520, emoji: '👑', amenities: ['Helipad', 'Pool', 'Gold Spa', 'Butler', 'WiFi'], desc: 'The pinnacle of opulence in the Dubai skyline.' },
    { name: 'Marina Bay Suites', stars: 4, price: 245, emoji: '⛵', amenities: ['Pool', 'Restaurant', 'Yacht Club', 'Gym', 'WiFi'], desc: 'Modern waterfront living with marina and yacht club access.' },
  ],
  London: [
    { name: 'The Royal Westminster', stars: 5, price: 360, emoji: '👑', amenities: ['Spa', 'Afternoon Tea', 'Bar', 'Concierge', 'WiFi'], desc: 'Regal elegance near Buckingham Palace with classic British charm.' },
    { name: 'Kensington Palace Hotel', stars: 4, price: 220, emoji: '🏛️', amenities: ['Restaurant', 'Garden', 'Gym', 'WiFi', 'Bar'], desc: 'Victorian grandeur in the heart of Kensington, near Hyde Park.' },
    { name: 'Thames Riverside', stars: 5, price: 395, emoji: '🌊', amenities: ['Spa', 'Riverfront Dining', 'Pool', 'Bar', 'WiFi'], desc: 'Sleek modern hotel with panoramic Thames views and glass-walled pool.' },
  ],
  Maldives: [
    { name: 'Aqua Pearl Resort', stars: 5, price: 580, emoji: '🐚', amenities: ['Overwater Villa', 'Diving', 'Spa', 'Private Pool', 'WiFi'], desc: 'Overwater villas with glass floors above crystal-clear lagoons.' },
    { name: 'Sunset Lagoon Villas', stars: 5, price: 650, emoji: '🌅', amenities: ['Private Beach', 'Butler', 'Spa', 'Diving', 'WiFi'], desc: 'Exclusive island escape with sunset-facing private villas.' },
    { name: 'Coral Paradise', stars: 4, price: 380, emoji: '🐠', amenities: ['Beach', 'Snorkeling', 'Restaurant', 'Pool', 'WiFi'], desc: 'Vibrant coral reef at your doorstep with eco-luxury accommodations.' },
  ],
  India: [
    // Delhi
    { name: 'The Imperial Grand', stars: 5, price: 280, emoji: '🏛️', amenities: ['Spa', 'Pool', 'Fine Dining', 'Butler', 'WiFi'], desc: 'Colonial-era grandeur in the heart of New Delhi with world-class dining.' },
    { name: 'The Leela Palace Delhi', stars: 5, price: 350, emoji: '👑', amenities: ['Rooftop Pool', 'Spa', 'Michelin Dining', 'Bar', 'WiFi'], desc: 'Ultra-luxury palace in Diplomatic Enclave with stunning Lutyens\' Delhi views.' },
    { name: 'Taj Mahal Hotel Delhi', stars: 5, price: 260, emoji: '✨', amenities: ['Spa', 'Pool', 'Restaurant', 'Concierge', 'WiFi'], desc: 'Iconic 5-star landmark near India Gate blending Mughal grandeur and modern luxury.' },
    // Noida
    { name: 'Radisson Blu Noida', stars: 4, price: 140, emoji: '🌆', amenities: ['Pool', 'Gym', 'Restaurant', 'Bar', 'WiFi'], desc: 'Sleek business-luxury hotel in the heart of Noida\'s bustling cityscape.' },
    { name: 'The Jehan Noida', stars: 5, price: 180, emoji: '🏙️', amenities: ['Infinity Pool', 'Spa', 'Sky Lounge', 'Gym', 'WiFi'], desc: 'Contemporary high-rise hotel offering panoramic NCR skyline views and premium comfort.' },
    // Mumbai
    { name: 'Taj Mahal Palace Mumbai', stars: 5, price: 390, emoji: '🌊', amenities: ['Sea View', 'Spa', 'Pool', 'Heritage Wing', 'WiFi'], desc: 'The legendary waterfront icon at the Gateway of India — timeless Mumbai luxury.' },
    { name: 'The Oberoi Mumbai', stars: 5, price: 320, emoji: '🌃', amenities: ['Ocean View', 'Spa', 'Fine Dining', 'Pool', 'WiFi'], desc: 'Contemporary elegance on Marine Drive with sweeping Arabian Sea panoramas.' },
    { name: 'Trident Nariman Point', stars: 5, price: 230, emoji: '⛵', amenities: ['Pool', 'Spa', 'Restaurant', 'Bay View', 'WiFi'], desc: 'Sophisticated bayfront retreat overlooking the Queen\'s Necklace promenade.' },
    // Gujarat
    { name: 'Taj Falaknuma Ahmedabad', stars: 5, price: 200, emoji: '🕌', amenities: ['Heritage Walk', 'Spa', 'Pool', 'Restaurant', 'WiFi'], desc: 'Regal heritage hotel in Ahmedabad celebrating Gujarat\'s vibrant art and culture.' },
    { name: 'The Grand Bhavnagar', stars: 4, price: 160, emoji: '🦁', amenities: ['Wildlife Safari', 'Pool', 'Restaurant', 'Garden', 'WiFi'], desc: 'Palatial retreat near Velavadar — gateway to Gujarat\'s wild beauty and Gir lions.' },
    { name: 'Statue of Unity Resort', stars: 5, price: 250, emoji: '🗿', amenities: ['Landmark View', 'Spa', 'Infinity Pool', 'Adventure', 'WiFi'], desc: 'Luxury eco-resort with breathtaking views of the world\'s tallest statue in Kevadia.' },
    // Others
    { name: 'Taj Lakeside Palace', stars: 5, price: 340, emoji: '🏯', amenities: ['Lake View', 'Spa', 'Pool', 'Heritage Tours', 'WiFi'], desc: 'A majestic palace hotel on the shores of Lake Pichola in Udaipur.' },
    { name: 'Kerala Backwater Resort', stars: 5, price: 310, emoji: '🌿', amenities: ['Houseboat', 'Ayurveda Spa', 'Yoga', 'Pool', 'WiFi'], desc: 'Tranquil luxury nestled among Kerala\'s lush backwaters and coconut groves.' },
  ],
};

const ROOM_TYPES = [
  { name: 'Standard', multiplier: 1, desc: 'Comfortable room with essential amenities' },
  { name: 'Deluxe', multiplier: 1.6, desc: 'Spacious upgrade with premium furnishings' },
  { name: 'Suite', multiplier: 2.5, desc: 'Luxurious suite with separate living area' },
  { name: 'Presidential', multiplier: 4.2, desc: 'Ultimate luxury with exclusive privileges' },
];

// ─── Conversation States ───────────────────────────────────────
const STATES = {
  WELCOME: 'welcome',
  DESTINATION: 'destination',
  HOTEL: 'hotel',
  CHECKIN: 'checkin',
  CHECKOUT: 'checkout',
  ROOM: 'room',
  GUESTS: 'guests',
  DETAILS: 'details',
  REVIEW: 'review',
  CONFIRMED: 'confirmed',
};

// ─── Booking State ─────────────────────────────────────────────
let booking = resetBooking();
let currentState = STATES.WELCOME;
let isTyping = false;

function resetBooking() {
  return {
    destination: null,
    hotel: null,
    checkinDate: null,
    checkoutDate: null,
    roomType: null,
    adults: 1,
    children: 0,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    nightCount: 0,
    totalPrice: 0,
  };
}

// ─── DOM References ────────────────────────────────────────────
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const confirmationOverlay = document.getElementById('confirmation-overlay');
const confettiCanvas = document.getElementById('confetti-canvas');

// ─── Initialize ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  startConversation();
});

sendBtn.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

document.getElementById('btn-new-booking').addEventListener('click', () => {
  confirmationOverlay.classList.remove('active');
  stopConfetti();
  booking = resetBooking();
  currentState = STATES.WELCOME;
  chatMessages.innerHTML = '';
  resetSidebar();
  startConversation();
});

// ─── Message Rendering ────────────────────────────────────────
function addMessage(text, sender, extra = '') {
  const row = document.createElement('div');
  row.className = `message-row ${sender}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = sender === 'bot' ? 'L' : 'U';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';

  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  bubble.innerHTML = `${text}${extra}<span class="message-time">${time}</span>`;

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatMessages.appendChild(row);
  scrollToBottom();
}

function addBotMessage(text, extra = '') {
  addMessage(text, 'bot', extra);
}

function addUserMessage(text) {
  addMessage(text, 'user');
}

function showTyping() {
  if (isTyping) return;
  isTyping = true;
  const row = document.createElement('div');
  row.className = 'message-row bot';
  row.id = 'typing-row';

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = 'L';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.innerHTML = `<div class="typing-indicator"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatMessages.appendChild(row);
  scrollToBottom();
}

function hideTyping() {
  isTyping = false;
  const typingRow = document.getElementById('typing-row');
  if (typingRow) typingRow.remove();
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}

// ─── Quick Reply Chips ─────────────────────────────────────────
function createChips(options, callback) {
  const wrapper = document.createElement('div');
  wrapper.className = 'quick-replies';

  options.forEach((opt) => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = typeof opt === 'string' ? opt : opt.label;
    chip.addEventListener('click', () => {
      // Mark selected
      wrapper.querySelectorAll('.chip').forEach((c) => {
        c.classList.remove('selected');
        c.style.pointerEvents = 'none';
        c.style.opacity = '0.4';
      });
      chip.classList.add('selected');
      chip.style.opacity = '1';
      const value = typeof opt === 'string' ? opt : opt.value;
      callback(value);
    });
    wrapper.appendChild(chip);
  });

  return wrapper;
}

// ─── Conversation Engine ───────────────────────────────────────
function startConversation() {
  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(
      `Welcome to <strong class="shimmer-text">LuxeStay</strong>! ✨<br><br>` +
      `I'm your personal booking concierge, here to help you find the perfect luxury stay.<br><br>` +
      `Where would you like to travel?`
    );
    currentState = STATES.DESTINATION;
    showDestinationChips();
  }, 1200);
}

function showDestinationChips() {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const chipOptions = CITIES.map((c) => ({ label: `${c.icon} ${c.name}`, value: c.name }));
    const chips = createChips(chipOptions, handleDestinationSelect);
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    bubble.innerHTML = `Choose your dream destination:<span class="message-time">${time}</span>`;
    bubble.appendChild(chips);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }, 600);
}

function handleDestinationSelect(city) {
  booking.destination = city;
  updateSummary('destination', city);
  addUserMessage(`${CITIES.find((c) => c.name === city).icon} ${city}`);

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(`Excellent choice! ${city} is absolutely wonderful. 🌟<br><br>Here are our curated luxury hotels:`);
    showHotelCards(city);
  }, 1000);
  currentState = STATES.HOTEL;
}

function showHotelCards(city) {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const hotels = HOTELS[city];
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    bubble.innerHTML = `Select a hotel to continue:<span class="message-time">${time}</span>`;

    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'hotel-cards';

    hotels.forEach((hotel) => {
      const card = document.createElement('div');
      card.className = 'hotel-card';
      card.innerHTML = `
        <div class="hotel-card-image">${hotel.emoji}</div>
        <div class="hotel-card-info">
          <div class="hotel-card-name">${hotel.name}</div>
          <div class="hotel-card-stars">${'★'.repeat(hotel.stars)}${'☆'.repeat(5 - hotel.stars)}</div>
          <div class="hotel-card-amenities">${hotel.amenities.join(' · ')}</div>
        </div>
        <div class="hotel-card-price">
          <div class="price-value">$${hotel.price}</div>
          <div class="price-label">per night</div>
        </div>
      `;
      card.addEventListener('click', () => handleHotelSelect(hotel, cardsContainer));
      cardsContainer.appendChild(card);
    });

    bubble.appendChild(cardsContainer);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }, 700);
}

function handleHotelSelect(hotel, container) {
  // Disable other cards
  container.querySelectorAll('.hotel-card').forEach((c) => {
    c.style.pointerEvents = 'none';
    c.style.opacity = '0.35';
  });
  event.currentTarget.style.opacity = '1';
  event.currentTarget.style.borderColor = 'var(--gold)';

  booking.hotel = hotel;
  updateSummary('hotel', hotel.name);
  addUserMessage(`${hotel.emoji} ${hotel.name}`);

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(
      `${hotel.name} — a superb choice! ${hotel.desc}<br><br>` +
      `Now, when would you like to check in?`
    );
    showDatePicker('checkin');
  }, 1000);
  currentState = STATES.CHECKIN;
}

function showDatePicker(type) {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';

    const label = type === 'checkin' ? 'Check-in date' : 'Check-out date';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    bubble.innerHTML = `Select your <strong>${label.toLowerCase()}</strong>:<span class="message-time">${time}</span>`;

    const wrapper = document.createElement('div');
    wrapper.className = 'date-input-wrapper';

    const input = document.createElement('input');
    input.type = 'date';
    const today = new Date();
    if (type === 'checkin') {
      input.min = today.toISOString().split('T')[0];
    } else {
      const minDate = new Date(booking.checkinDate);
      minDate.setDate(minDate.getDate() + 1);
      input.min = minDate.toISOString().split('T')[0];
    }
    input.id = `date-picker-${type}`;

    const btn = document.createElement('button');
    btn.className = 'date-submit-btn';
    btn.textContent = 'Confirm';
    btn.addEventListener('click', () => {
      if (!input.value) return;
      handleDateSelect(type, input.value, wrapper);
    });

    wrapper.appendChild(input);
    wrapper.appendChild(btn);
    bubble.appendChild(wrapper);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }, 600);
}

function handleDateSelect(type, dateStr, container) {
  container.querySelectorAll('input, button').forEach((el) => (el.disabled = true));
  container.style.opacity = '0.5';

  const formatted = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  if (type === 'checkin') {
    booking.checkinDate = dateStr;
    updateSummary('checkin', formatted);
    addUserMessage(`📅 Check-in: ${formatted}`);
    currentState = STATES.CHECKOUT;

    showTyping();
    setTimeout(() => {
      hideTyping();
      addBotMessage(`Great! Check-in set for <strong>${formatted}</strong>.<br><br>And when would you like to check out?`);
      showDatePicker('checkout');
    }, 800);
  } else {
    booking.checkoutDate = dateStr;
    updateSummary('checkout', formatted);
    addUserMessage(`📅 Check-out: ${formatted}`);

    // Calculate nights
    const ci = new Date(booking.checkinDate);
    const co = new Date(dateStr);
    booking.nightCount = Math.round((co - ci) / (1000 * 60 * 60 * 24));
    updateSummary('nights', `${booking.nightCount} night${booking.nightCount > 1 ? 's' : ''}`);

    currentState = STATES.ROOM;
    showTyping();
    setTimeout(() => {
      hideTyping();
      addBotMessage(
        `Perfect! That's <strong>${booking.nightCount} night${booking.nightCount > 1 ? 's' : ''}</strong>.<br><br>` +
        `What type of room would you prefer?`
      );
      showRoomChips();
    }, 900);
  }
}

function showRoomChips() {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let roomHTML = `Select your room type:<span class="message-time">${time}</span>`;
    bubble.innerHTML = roomHTML;

    const chipOptions = ROOM_TYPES.map((r) => {
      const price = Math.round(booking.hotel.price * r.multiplier);
      return { label: `${r.name} — $${price}/night`, value: r.name };
    });
    const chips = createChips(chipOptions, handleRoomSelect);
    bubble.appendChild(chips);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }, 600);
}

function handleRoomSelect(roomName) {
  const room = ROOM_TYPES.find((r) => r.name === roomName);
  booking.roomType = room;
  const perNight = Math.round(booking.hotel.price * room.multiplier);
  updateSummary('room', `${room.name} ($${perNight}/night)`);
  booking.totalPrice = perNight * booking.nightCount;
  updateSummary('total', `$${booking.totalPrice.toLocaleString()}`);

  addUserMessage(`🛏️ ${room.name} Room`);
  currentState = STATES.GUESTS;

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(`${room.name} — ${room.desc}.<br><br>How many guests will be staying?`);
    showGuestSelector();
  }, 900);
}

function showGuestSelector() {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let adults = 1;
    let children = 0;

    const selector = document.createElement('div');
    selector.className = 'guest-selector';
    selector.innerHTML = `
      <div class="guest-row">
        <span class="guest-row-label">Adults</span>
        <div class="guest-row-controls">
          <button class="guest-btn" id="adult-minus">−</button>
          <span class="guest-count" id="adult-count">1</span>
          <button class="guest-btn" id="adult-plus">+</button>
        </div>
      </div>
      <div class="guest-row">
        <span class="guest-row-label">Children</span>
        <div class="guest-row-controls">
          <button class="guest-btn" id="child-minus">−</button>
          <span class="guest-count" id="child-count">0</span>
          <button class="guest-btn" id="child-plus">+</button>
        </div>
      </div>
    `;

    const confirmBtn = document.createElement('button');
    confirmBtn.className = 'guest-confirm-btn';
    confirmBtn.textContent = 'Confirm Guests';

    bubble.innerHTML = `Select number of guests:<span class="message-time">${time}</span>`;
    bubble.appendChild(selector);
    bubble.appendChild(confirmBtn);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();

    // Event listeners
    const adultCount = selector.querySelector('#adult-count');
    const childCount = selector.querySelector('#child-count');
    const adultMinus = selector.querySelector('#adult-minus');
    const adultPlus = selector.querySelector('#adult-plus');
    const childMinus = selector.querySelector('#child-minus');
    const childPlus = selector.querySelector('#child-plus');

    adultMinus.addEventListener('click', () => {
      if (adults > 1) { adults--; adultCount.textContent = adults; }
    });
    adultPlus.addEventListener('click', () => {
      if (adults < 6) { adults++; adultCount.textContent = adults; }
    });
    childMinus.addEventListener('click', () => {
      if (children > 0) { children--; childCount.textContent = children; }
    });
    childPlus.addEventListener('click', () => {
      if (children < 4) { children++; childCount.textContent = children; }
    });

    confirmBtn.addEventListener('click', () => {
      confirmBtn.disabled = true;
      confirmBtn.style.opacity = '0.5';
      selector.querySelectorAll('.guest-btn').forEach((b) => (b.disabled = true));
      handleGuestSelect(adults, children);
    });
  }, 600);
}

function handleGuestSelect(adults, children) {
  booking.adults = adults;
  booking.children = children;
  const guestStr = `${adults} Adult${adults > 1 ? 's' : ''}${children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''}`;
  updateSummary('guests', guestStr);

  addUserMessage(`👥 ${guestStr}`);
  currentState = STATES.DETAILS;

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(`Wonderful! Almost there.<br><br>Please provide the primary guest details for the booking.`);
    showGuestForm();
  }, 900);
}

function showGuestForm() {
  showTyping();
  setTimeout(() => {
    hideTyping();
    const row = document.createElement('div');
    row.className = 'message-row bot';
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'L';
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const form = document.createElement('div');
    form.className = 'guest-form';
    form.innerHTML = `
      <div class="form-field">
        <label for="guest-name">Full Name</label>
        <input type="text" id="guest-name" placeholder="John Smith" />
      </div>
      <div class="form-field">
        <label for="guest-email">Email Address</label>
        <input type="email" id="guest-email" placeholder="john@example.com" />
      </div>
      <div class="form-field">
        <label for="guest-phone">Phone Number</label>
        <input type="tel" id="guest-phone" placeholder="+1 234 567 8900" />
      </div>
    `;

    const submitBtn = document.createElement('button');
    submitBtn.className = 'form-submit-btn';
    submitBtn.textContent = 'Continue to Review';
    submitBtn.addEventListener('click', () => {
      const name = form.querySelector('#guest-name').value.trim();
      const email = form.querySelector('#guest-email').value.trim();
      const phone = form.querySelector('#guest-phone').value.trim();

      if (!name || !email) {
        form.querySelector('#guest-name').style.borderColor = !name ? 'var(--error)' : '';
        form.querySelector('#guest-email').style.borderColor = !email ? 'var(--error)' : '';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.5';
      form.querySelectorAll('input').forEach((i) => (i.disabled = true));
      handleGuestDetails(name, email, phone);
    });

    bubble.innerHTML = `Fill in your details:<span class="message-time">${time}</span>`;
    bubble.appendChild(form);
    bubble.appendChild(submitBtn);
    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    scrollToBottom();
  }, 600);
}

function handleGuestDetails(name, email, phone) {
  booking.guestName = name;
  booking.guestEmail = email;
  booking.guestPhone = phone;

  addUserMessage(`📋 ${name}<br>${email}${phone ? '<br>' + phone : ''}`);
  currentState = STATES.REVIEW;

  showTyping();
  setTimeout(() => {
    hideTyping();
    showBookingReview();
  }, 1200);
}

function showBookingReview() {
  const perNight = Math.round(booking.hotel.price * booking.roomType.multiplier);
  const guestStr = `${booking.adults} Adult${booking.adults > 1 ? 's' : ''}${booking.children > 0 ? `, ${booking.children} Child${booking.children > 1 ? 'ren' : ''}` : ''}`;

  const ciFormatted = new Date(booking.checkinDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const coFormatted = new Date(booking.checkoutDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  const reviewHTML = `
    <div class="review-card">
      <h3>📋 Booking Summary</h3>
      <div class="review-row"><span class="label">Guest</span><span class="value">${booking.guestName}</span></div>
      <div class="review-row"><span class="label">Destination</span><span class="value">${booking.destination}</span></div>
      <div class="review-row"><span class="label">Hotel</span><span class="value">${booking.hotel.name}</span></div>
      <div class="review-row"><span class="label">Room</span><span class="value">${booking.roomType.name}</span></div>
      <div class="review-row"><span class="label">Check-in</span><span class="value">${ciFormatted}</span></div>
      <div class="review-row"><span class="label">Check-out</span><span class="value">${coFormatted}</span></div>
      <div class="review-row"><span class="label">Guests</span><span class="value">${guestStr}</span></div>
      <div class="review-row"><span class="label">Rate</span><span class="value">$${perNight} × ${booking.nightCount} nights</span></div>
      <div class="review-total"><span class="label">Total Amount</span><span class="value">$${booking.totalPrice.toLocaleString()}</span></div>
      <div class="review-actions">
        <button class="btn-confirm" id="review-confirm">✨ Confirm Booking</button>
        <button class="btn-cancel" id="review-cancel">Cancel</button>
      </div>
    </div>
  `;

  addBotMessage(`Here's your complete booking for review:`, reviewHTML);

  setTimeout(() => {
    document.getElementById('review-confirm').addEventListener('click', handleConfirmBooking);
    document.getElementById('review-cancel').addEventListener('click', handleCancelBooking);
  }, 100);
}

function handleConfirmBooking() {
  document.getElementById('review-confirm').disabled = true;
  document.getElementById('review-cancel').disabled = true;

  addUserMessage('✅ Confirm my booking');
  currentState = STATES.CONFIRMED;

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(`🎉 Your booking has been confirmed! A confirmation email has been sent to <strong>${booking.guestEmail}</strong>.<br><br>Thank you for choosing LuxeStay. We hope you have an incredible stay!`);
    showConfirmationOverlay();
  }, 1500);
}

function handleCancelBooking() {
  document.getElementById('review-confirm').disabled = true;
  document.getElementById('review-cancel').disabled = true;

  addUserMessage('❌ Cancel');
  booking = resetBooking();
  currentState = STATES.WELCOME;
  resetSidebar();

  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(`No worries! Let's start fresh. Where would you like to travel?`);
    showDestinationChips();
  }, 800);
}

// ─── Handle free text input ────────────────────────────────────
function handleSend() {
  const text = chatInput.value.trim();
  if (!text || isTyping) return;

  chatInput.value = '';
  addUserMessage(text);

  // Simple free-text handling based on state
  switch (currentState) {
    case STATES.DESTINATION: {
      const match = CITIES.find((c) => c.name.toLowerCase() === text.toLowerCase());
      if (match) {
        handleDestinationSelect(match.name);
      } else {
        showTyping();
        setTimeout(() => {
          hideTyping();
          addBotMessage(`I didn't recognize that destination. Please select from the available cities below, or type one of: ${CITIES.map((c) => c.name).join(', ')}.`);
        }, 600);
      }
      break;
    }
    case STATES.ROOM: {
      const match = ROOM_TYPES.find((r) => r.name.toLowerCase() === text.toLowerCase());
      if (match) {
        handleRoomSelect(match.name);
      } else {
        showTyping();
        setTimeout(() => {
          hideTyping();
          addBotMessage(`Please select a room type: ${ROOM_TYPES.map((r) => r.name).join(', ')}.`);
        }, 600);
      }
      break;
    }
    default:
      showTyping();
      setTimeout(() => {
        hideTyping();
        addBotMessage(`Please use the interactive controls above to continue with your booking. I'll guide you through each step! 😊`);
      }, 600);
  }
}

// ─── Sidebar Updates ───────────────────────────────────────────
function updateSummary(field, value) {
  const map = {
    destination: 'summary-destination-val',
    hotel: 'summary-hotel-val',
    checkin: 'summary-checkin-val',
    checkout: 'summary-checkout-val',
    room: 'summary-room-val',
    guests: 'summary-guests-val',
    nights: 'summary-nights-val',
    total: 'summary-total-val',
  };

  const el = document.getElementById(map[field]);
  if (el) {
    el.textContent = value;
    el.classList.add('active');
    el.parentElement.classList.add('filled');
    setTimeout(() => el.parentElement.classList.remove('filled'), 500);
  }
}

function resetSidebar() {
  const ids = ['summary-destination-val', 'summary-hotel-val', 'summary-checkin-val', 'summary-checkout-val', 'summary-room-val', 'summary-guests-val', 'summary-nights-val', 'summary-total-val'];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = '—';
      el.classList.remove('active');
    }
  });
}

// ─── Confirmation Overlay ──────────────────────────────────────
function showConfirmationOverlay() {
  const ref = 'LXS-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  document.getElementById('booking-ref').textContent = `Reference: #${ref}`;

  const ciFormatted = new Date(booking.checkinDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const coFormatted = new Date(booking.checkoutDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  document.getElementById('confirmation-details').innerHTML = `
    <div class="detail-row"><span class="label">Guest</span><span class="value">${booking.guestName}</span></div>
    <div class="detail-row"><span class="label">Hotel</span><span class="value">${booking.hotel.name}, ${booking.destination}</span></div>
    <div class="detail-row"><span class="label">Dates</span><span class="value">${ciFormatted} — ${coFormatted}</span></div>
    <div class="detail-row"><span class="label">Room</span><span class="value">${booking.roomType.name}</span></div>
    <div class="detail-row"><span class="label">Total</span><span class="value">$${booking.totalPrice.toLocaleString()}</span></div>
  `;

  confirmationOverlay.classList.add('active');
  startConfetti();
}

// ─── Confetti Effect ───────────────────────────────────────────
let confettiAnimationId = null;

function startConfetti() {
  const canvas = confettiCanvas;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');

  const pieces = [];
  const colors = ['#c9a84c', '#e4c76b', '#4ecb71', '#f0ece4', '#ff6b8a', '#6bc5e4', '#a84cc9'];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.vy += 0.05;

      if (p.y > canvas.height) {
        p.opacity -= 0.02;
      }

      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (alive) {
      confettiAnimationId = requestAnimationFrame(animate);
    }
  }

  animate();
}

function stopConfetti() {
  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
    confettiAnimationId = null;
  }
  const ctx = confettiCanvas.getContext('2d');
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

// ─── Background Particles ─────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const count = 50;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.3 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(201, 168, 76, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}
