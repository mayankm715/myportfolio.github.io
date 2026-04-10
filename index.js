const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const themeToggle = document.getElementById('theme-toggle');
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const paytmPayButton = document.getElementById('paytm-pay-button');
const upiAmountInput = document.getElementById('upi-amount');
const upiNoteInput = document.getElementById('upi-note');
const upiQrImage = document.getElementById('upi-qr-image');
const upiFeedback = document.getElementById('upi-feedback');
const cardModal = document.getElementById('card-payment-modal');
const cardForm = document.getElementById('card-payment-form');
const modalFeedback = document.getElementById('modal-feedback');
const closeModal = document.getElementById('close-modal');
const cardNumberInput = document.getElementById('card-number');
const expiryInput = document.getElementById('expiry');
const cvvInput = document.getElementById('cvv');
const cardholderNameInput = document.getElementById('cardholder-name');
const paymentAmountHidden = document.getElementById('payment-amount');
const paymentNoteHidden = document.getElementById('payment-note');
const modalAmountDisplay = document.getElementById('modal-amount-display');

// Removed fixed 500 default - user enters any amount >=1


const UPI_DETAILS = {
  pa: '8445569071@ybl',
  pn: 'Mayank Mishra',
  cu: 'INR',
};

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

const storedTheme = localStorage.getItem('theme');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function updateThemeButton(theme) {
  if (!themeToggle) return;
  const themeIcon = themeToggle.querySelector('.theme-icon');
  const themeLabel = themeToggle.querySelector('.theme-label');

  if (theme === 'light') {
    themeIcon.textContent = '🌙';
    themeLabel.textContent = 'Dark';
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    themeToggle.classList.remove('light-mode');
  } else {
    themeIcon.textContent = '☀️';
    themeLabel.textContent = 'Light';
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
    themeToggle.classList.add('light-mode');
  }
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('light-theme', theme === 'light');
  document.documentElement.classList.toggle('dark-theme', theme === 'dark');
  updateThemeButton(theme);
  localStorage.setItem('theme', theme);
}

function initTheme() {
  const initialTheme = storedTheme || (prefersLight ? 'light' : 'dark');
  applyTheme(initialTheme);
}

initTheme();

function formatAmount(value) {
  const amount = Number(value);
  if (Number.isFinite(amount) && amount > 0) {
    return amount.toFixed(2);
  }
  return null;
}

function buildUpiUri(amount, note) {
  const params = [];
  params.push(`pa=${encodeURIComponent(UPI_DETAILS.pa)}`);
  params.push(`pn=${encodeURIComponent(UPI_DETAILS.pn)}`);
  params.push(`cu=${encodeURIComponent(UPI_DETAILS.cu)}`);
  if (amount) params.push(`am=${encodeURIComponent(amount)}`);
  if (note) params.push(`tn=${encodeURIComponent(note)}`);
  return `upi://pay?${params.join('&')}`;
}

function updateUpiQr() {
  if (!upiQrImage) return;
  const amount = formatAmount(upiAmountInput?.value || '');
  const note = upiNoteInput?.value.trim() || '';
  const uri = buildUpiUri(amount, note);
  upiQrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(uri)}`;
}

if (upiAmountInput) {
  upiAmountInput.addEventListener('input', updateUpiQr);
}
if (upiNoteInput) {
  upiNoteInput.addEventListener('input', updateUpiQr);
}
if (paytmPayButton) {
  paytmPayButton.addEventListener('click', (event) => {
    event.preventDefault();
    
    const amount = upiAmountInput?.value || '500';
    const note = upiNoteInput?.value.trim() || '';
    
    // Prefill modal
    if (paymentAmountHidden) paymentAmountHidden.value = amount;
    if (paymentNoteHidden) paymentNoteHidden.value = note;
    if (modalAmountDisplay) modalAmountDisplay.textContent = amount;
    
    cardModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
}

updateUpiQr();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
  });
}

navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    siteNav.classList.remove('open');
  }
});

const navLinks = document.querySelectorAll('.site-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
  });
});

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

revealElements.forEach(el => revealObserver.observe(el));

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please fill in all fields before sending.';
    formFeedback.style.color = '#f87171';
    return;
  }

  formFeedback.textContent = 'Sending message...';
  formFeedback.style.color = '#f8fafc';

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, message }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Unable to send message.');
    }

    formFeedback.textContent = 'Thanks! Your message has been received.';
    formFeedback.style.color = '#94d3a2';
    contactForm.reset();

// Hide the message after 10 seconds
    setTimeout(() => {
      formFeedback.textContent = '';
      console.log('Message hidden after 10 seconds');
    }, 10000);
  } catch (error) {
    formFeedback.textContent = 'Unable to send message. Please try again later.';
    formFeedback.style.color = '#f87171';
    console.error('Contact submit error:', error);
  }
});

// Card payment modal logic
function maskCardNumber(cardNum) {
  if (!cardNum) return '';
  const cleaned = cardNum.replace(/\\s/g, '');
  if (cleaned.length < 4) return cardNum;
  return cleaned.slice(0, -4).replace(/\\d/g, '*').replace(/(.{4})/g, '$1 ') + cleaned.slice(-4);
}

function formatCardNumber(e) {
  let value = e.target.value.replace(/\\s/g, '').replace(/[^0-9]/gi, '');
  const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
  e.target.value = formatted;
}

function formatExpiry(e) {
  let value = e.target.value.replace(/[^0-9]/g, '').slice(0,4);
  if (value.length >= 2) {
    value = value.slice(0,2) + '/' + value.slice(2,4);
  }
  e.target.value = value;
}

function closeCardModal() {
  cardModal.style.display = 'none';
  document.body.style.overflow = '';
  cardForm.reset();
  if (modalFeedback) modalFeedback.textContent = '';
}

if (closeModal) {
  closeModal.addEventListener('click', closeCardModal);
}

cardModal.addEventListener('click', (e) => {
  if (e.target === cardModal) closeCardModal();
});

if (cardNumberInput) cardNumberInput.addEventListener('input', formatCardNumber);
if (expiryInput) expiryInput.addEventListener('input', formatExpiry);
if (cvvInput) cvvInput.addEventListener('input', (e) => e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0,4));

if (cardForm) {
  cardForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(cardForm);
    const amount = parseFloat(formData.get('amount'));
    const note = formData.get('note');
    const rawCardNum = formData.get('cardNumber');
    const cardholderName = formData.get('cardholderName').trim();
    
    if (!amount || !rawCardNum || !cardholderName) {
      if (modalFeedback) {
        modalFeedback.textContent = 'Please fill all required fields.';
        modalFeedback.style.color = '#f87171';
      }
      return;
    }
    
    const maskedCard = maskCardNumber(rawCardNum);
    
    if (modalFeedback) {
      modalFeedback.textContent = 'Processing payment...';
      modalFeedback.style.color = '#f8fafc';
    }
    
    try {
      const response = await fetch('/api/process-card-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          note,
          cardNumber: maskedCard,
          cardholderName
        })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Payment failed');
      }
      
      if (upiFeedback) {
        upiFeedback.textContent = `Payment successful! ₹${amount} received via Paytm Card (${maskedCard}).`;
        upiFeedback.style.color = '#94d3a2';
      }
      if (modalFeedback) {
        modalFeedback.textContent = `Payment successful! Funds transferred to paytm.8445569071`;
        modalFeedback.style.color = '#94d3a2';
      }
      
      setTimeout(closeCardModal, 2000);
      
    } catch (error) {
      if (modalFeedback) {
        modalFeedback.textContent = error.message || 'Payment failed. Try again.';
        modalFeedback.style.color = '#f87171';
      }
      console.error('Payment error:', error);
    }
  });
}


