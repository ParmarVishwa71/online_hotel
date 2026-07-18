// Shared JavaScript for Luxe Haven

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  syncUserAuthHeader();
  setupNewsletter();
});

// Mobile Responsive Navigation
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.querySelectorAll('span').forEach((bar, index) => {
        if (navLinks.classList.contains('active')) {
          if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
          if (index === 1) bar.style.opacity = '0';
          if (index === 2) bar.style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
          bar.style.transform = 'none';
          bar.style.opacity = '1';
        }
      });
    });
  }
}

// Check logged in user and display dashboard link and name
function syncUserAuthHeader() {
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  if (currentUser) {
    // Determine path prefix based on whether we are inside a subfolder or root (here we're at root)
    let homePath = 'index.html';
    let roomsPath = 'rooms.html';
    let bookingPath = 'booking.html';
    let contactPath = 'contact.html';
    let dashboardPath = 'dashboard.html';
    let adminPath = 'admin.html';
    let authPath = 'auth.html';
    
    let html = '';
    
    // Check if the user is admin
    if (currentUser.role === 'admin' || currentUser.role === 'manager') {
      html += `<a href="${adminPath}" class="btn btn-outline btn-sm">Admin Panel</a>`;
    }
    
    html += `
      <a href="${dashboardPath}" class="btn btn-outline btn-sm" style="display: flex; align-items: center; gap: 5px;">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${currentUser.name.split(' ')[0]}
      </a>
      <button onclick="logoutUser()" class="btn btn-primary btn-sm">Logout</button>
    `;
    
    navActions.innerHTML = html;
  } else {
    navActions.innerHTML = `
      <a href="auth.html" class="btn btn-outline btn-sm">Sign In</a>
      <a href="rooms.html" class="btn btn-primary btn-sm">Book Now</a>
    `;
  }
}

// User logout handler
window.logoutUser = function() {
  localStorage.removeItem('currentUser');
  // Show notification and redirect
  showToast('Logged out successfully', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
};

// Toast notification helper
window.showToast = function(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    toastContainer.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.style.cssText = `
    background-color: ${type === 'success' ? '#10B981' : type === 'danger' ? '#EF4444' : '#0A2240'};
    color: #ffffff;
    padding: 12px 24px;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transform: translateY(20px);
    opacity: 0;
    transition: all 0.3s ease;
  `;
  toast.innerText = message;
  toastContainer.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 10);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.transform = 'translateY(-20px)';
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
};

// Setup Newsletter Form
function setupNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value) {
        showToast(`Thank you for subscribing, ${input.value}!`, 'success');
        input.value = '';
      }
    });
  }
}
