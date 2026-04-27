// Sticky navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
});

// Intersection observer for reveal animations
const observerOptions = {
  threshold: 0.12
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal, .feature-item, .dish-card, .testi-card').forEach(el => {
  observer.observe(el);
});

// Staggered dish cards
document.querySelectorAll('.dish-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

// Staggered testi cards
document.querySelectorAll('.testi-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});

// Active nav links on scroll
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop;
    const sectionHeight = sec.clientHeight;
    if (window.scrollY >= sectionTop - 150) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) {
      a.classList.add('active');
    }
  });
});

// Reservation handler
function handleReservation() {
  const inputs = document.querySelectorAll('#reservation input, #reservation select');
  let valid = true;
  
  inputs.forEach(inp => {
    if (inp.hasAttribute('required') && !inp.value) {
      inp.style.borderColor = '#ff4444';
      valid = false;
    } else if (inp.tagName === 'INPUT' || inp.tagName === 'SELECT') {
      if (!inp.value && inp.type !== 'checkbox') {
        // Simple validation for demo
        // inp.style.borderColor = '#ff4444';
        // valid = false;
      } else {
        inp.style.borderColor = '';
      }
    }
  });

  // Basic validation check for demo purposes
  const nameInput = document.querySelector('input[placeholder="Your full name"]');
  const phoneInput = document.querySelector('input[placeholder="+1 (000) 000-0000"]');
  
  if (!nameInput.value || !phoneInput.value) {
    if(!nameInput.value) nameInput.style.borderColor = '#ff4444';
    if(!phoneInput.value) phoneInput.style.borderColor = '#ff4444';
    valid = false;
  }

  if (valid) {
    const btn = document.querySelector('.res-submit .btn-gold');
    btn.innerHTML = '♛ &nbsp; Reservation Confirmed!';
    btn.style.background = '#2a6a2a';
    btn.style.pointerEvents = 'none';
    
    // Optional: Reset form or show success message
    console.log('Reservation submitted successfully');
  }
}

// Smooth parallax on hero
window.addEventListener('scroll', () => {
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo && window.scrollY < window.innerHeight) {
    const scrollValue = window.scrollY * 0.15;
    // We already have a scale animation, let's just add subtle translate if needed
    // heroImg.style.transform = `scale(1.15) translateY(${scrollValue}px)`;
  }
});

// Mobile Hamburger Toggle
const hamburger = document.querySelector('.hamburger');
const navLinksMob = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

if (hamburger && navLinksMob) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksMob.classList.toggle('active');
    
    // Prevent scroll when menu is open
    if (navLinksMob.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksMob.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });
}

// Logo scrolling is handled natively by CSS scroll-behavior: smooth via href="#hero"

/* ── FLOATING CONTROLS LOGIC ── */
const scrollTopBtn = document.getElementById('scrollTop');
const chatToggle = document.getElementById('chatToggle');
const chatPopup = document.getElementById('chatPopup');
const closeChat = document.getElementById('closeChat');
const chatLinks = document.querySelectorAll('.chat-btn');

// Scroll To Top & Chat Visibility
window.addEventListener('scroll', () => {
  // Scroll Top
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // Chat Toggle
  if (window.scrollY > 250) {
    chatToggle.classList.add('visible');
  } else {
    chatToggle.classList.remove('visible');
    chatPopup.classList.remove('active'); // Minimize if user scrolls back up
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Chat Logic
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessage');
let chatAutoOpened = false;

function toggleChat() {
  chatPopup.classList.add('active');
  chatToggle.classList.add('visible'); // Ensure button is visible if triggered via script
  chatAutoOpened = true;
}

chatToggle.addEventListener('click', () => {
  chatPopup.classList.toggle('active');
  chatAutoOpened = true;
});

closeChat.addEventListener('click', () => chatPopup.classList.remove('active'));

function addMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('msg', sender);
  msgDiv.innerHTML = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleBotReply(userMsg) {
  const msg = userMsg.toLowerCase();
  let reply = "Welcome to <strong>Royal Taste</strong>. How can we help you today?";

  if (msg.includes('menu')) {
    reply = "👉 Our premium menu includes steak, pasta, seafood and chef specials.";
  } else if (msg.includes('book') || msg.includes('reser')) {
    reply = "👉 You can reserve a table instantly using the <strong>Book A Table</strong> button at the top of the page.";
  } else if (msg.includes('time') || msg.includes('hour') || msg.includes('open')) {
    reply = "👉 We are open daily from <strong>10 AM to 11 PM</strong>.";
  }

  setTimeout(() => {
    addMessage(reply, 'bot');
  }, 600);
}

function sendUserMsg() {
  const text = chatInput.value.trim();
  if (text !== "") {
    addMessage(text, 'user');
    chatInput.value = "";
    handleBotReply(text);
  }
}

sendMessageBtn.addEventListener('click', sendUserMsg);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendUserMsg();
});

// Auto-popup logic after 4 seconds - triggers on every reload
window.addEventListener('load', () => {
  setTimeout(() => {
    // Only auto-open if the user hasn't already manually interacted
    if (!chatAutoOpened) {
      toggleChat();
    }
  }, 4000);
});
