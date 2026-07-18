// Rooms Page Logic for Luxe Haven

const ROOMS_DATA = [
  {
    id: "royal-suite",
    name: "Royal Suite",
    category: "Executive AC",
    price: 299,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    desc: "Our premier offering with panoramic views and climate control excellence.",
    amenities: ["WiFi", "Climate"],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "High-Speed Fiber WiFi" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Advanced Climate Control" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "King Size Premium Bed" }
    ]
  },
  {
    id: "garden-terrace",
    name: "Garden Terrace",
    category: "Comfort Non-AC",
    price: 149,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    desc: "Naturally ventilated spaces designed for eco-conscious comfort and peace.",
    amenities: ["WiFi"],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Standard WiFi Access" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 10l5 5-5 5M4 4v7a4 4 0 0 0 4 4h12" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "42\" Smart Entertainment" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Queen Size Bed" }
    ]
  },
  {
    id: "business-studio",
    name: "Business Studio",
    category: "Executive AC",
    price: 249,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    desc: "Tailored for the modern professional requiring silence and productivity.",
    amenities: ["WiFi", "Climate", "Workspace"],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Ergonomic Workspace" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Silent AC System" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 10V7h-2v5H8l4 4 4-4h-3z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Premium Coffee Station" }
    ]
  },
  {
    id: "heritage-twin",
    name: "Heritage Twin",
    category: "Comfort Non-AC",
    price: 129,
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
    desc: "Charming twin-bed layout with classic architecture and airy interiors.",
    amenities: [],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Twin Bed Arrangement" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 5h16v14H4z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Large Heritage Windows" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M2 12h20M12 2v20" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Rain Shower Suite" }
    ]
  },
  {
    id: "penthouse-loft",
    name: "Penthouse Loft",
    category: "Executive AC",
    price: 499,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
    desc: "The pinnacle of Luxe Haven. Multi-level living with bespoke concierge.",
    amenities: ["WiFi", "Climate", "Jacuzzi"],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Private Bar & Lounge" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "En-suite Jacuzzi" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "24/7 Butler Service" }
    ]
  },
  {
    id: "solo-sanctuary",
    name: "Solo Sanctuary",
    category: "Comfort Non-AC",
    price: 99,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    desc: "Perfectly proportioned for the independent traveler seeking quietude.",
    amenities: ["Workspace"],
    features: [
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "In-room Library Access" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Comfort Single Bed" },
      { icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 10V7h-2v5H8l4 4 4-4h-3z" stroke-linecap="round" stroke-linejoin="round"/></svg>`, text: "Courtyard Facing" }
    ]
  }
];

let activeCategory = 'all';
let maxPrice = 600;
let sortBy = 'default';
let selectedAmenities = [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  renderRooms();
  
  // Check if redirect search parameters exist from Home page
  const searchParams = JSON.parse(localStorage.getItem('luxeSearch'));
  if (searchParams) {
    showToast(`Showing available rooms for ${searchParams.guests} guests`, 'info');
    // Clear search parameters after consumption so it doesn't fire again
    localStorage.removeItem('luxeSearch');
  }
});

// Setup filters interface
function initFilters() {
  // Category tabs
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.filter;
      renderRooms();
    });
  });

  // Toggle filter panel
  const toggleBtn = document.getElementById('toggleFilterBtn');
  const panel = document.getElementById('filterPanel');
  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      panel.classList.toggle('active');
    });
  }

  // Price range slider
  const priceSlider = document.getElementById('priceRange');
  const priceLabel = document.getElementById('priceVal');
  if (priceSlider && priceLabel) {
    priceSlider.addEventListener('input', (e) => {
      maxPrice = parseInt(e.target.value);
      priceLabel.textContent = `$${maxPrice}`;
      renderRooms();
    });
  }

  // Sort dropdown
  const sortSelect = document.getElementById('sortBy');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderRooms();
    });
  }

  // Amenities checkboxes
  const checkBoxes = document.querySelectorAll('.amenity-checkbox');
  checkBoxes.forEach(cb => {
    cb.addEventListener('change', () => {
      selectedAmenities = Array.from(checkBoxes)
        .filter(c => c.checked)
        .map(c => c.value);
      renderRooms();
    });
  });
}

// Render dynamic room list
function renderRooms() {
  const container = document.getElementById('roomsContainer');
  if (!container) return;

  // Filter items
  let filtered = ROOMS_DATA.filter(room => {
    // Category match
    const matchesCategory = activeCategory === 'all' || room.category === activeCategory;
    
    // Price match
    const matchesPrice = room.price <= maxPrice;
    
    // Amenities match (all selected must be inside room.amenities)
    const matchesAmenities = selectedAmenities.every(a => room.amenities.includes(a));
    
    return matchesCategory && matchesPrice && matchesAmenities;
  });

  // Sort items
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  }

  // Generate HTML
  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: span 3; text-align: center; padding: var(--spacing-xl) 0;">
        <svg width="48" height="48" fill="none" stroke="var(--color-navy)" stroke-width="2" viewBox="0 0 24 24" style="margin-bottom: var(--spacing-sm); opacity: 0.5;">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <p style="color: var(--color-text-muted);">No rooms match your filters. Try resetting them.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(room => {
    const isFavorited = wishlist.includes(room.id);
    const badgeClass = room.category === 'Executive AC' ? 'badge-gold' : 'badge-navy';

    return `
      <div class="card room-card">
        <div class="room-card-image-wrap">
          <span class="badge ${badgeClass} room-card-badge">${room.category}</span>
          <button class="wishlist-heart ${isFavorited ? 'favorited' : ''}" onclick="toggleWishlist(event, '${room.id}')" aria-label="Add to Wishlist">
            <svg width="18" height="18" fill="${isFavorited ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <img src="${room.image}" alt="${room.name}" class="room-card-image">
        </div>
        <div class="room-card-body">
          <div class="room-card-header">
            <h3 class="room-card-title">${room.name}</h3>
            <div class="room-card-price-wrap">
              <span class="room-card-price">$${room.price}</span>
              <span class="room-card-price-period">per night</span>
            </div>
          </div>
          <p class="room-card-desc">${room.desc}</p>
          <div class="room-card-features">
            ${room.features.map(f => `
              <div class="room-feature-item">
                ${f.icon}
                <span>${f.text}</span>
              </div>
            `).join('')}
          </div>
          <button onclick="selectRoom('${room.id}')" class="btn ${room.category === 'Executive AC' ? 'btn-primary' : 'btn-outline'} btn-full">Select Room</button>
        </div>
      </div>
    `;
  }).join('');
}

// Toggle room in wishlist
window.toggleWishlist = function(event, roomId) {
  event.stopPropagation();
  const index = wishlist.indexOf(roomId);
  if (index === -1) {
    wishlist.push(roomId);
    showToast('Room added to wishlist', 'success');
  } else {
    wishlist.splice(index, 1);
    showToast('Room removed from wishlist', 'info');
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  renderRooms();
};

// Select room and redirect to Room Details Page
window.selectRoom = function(roomId) {
  const room = ROOMS_DATA.find(r => r.id === roomId);
  if (room) {
    localStorage.setItem('selectedRoom', JSON.stringify(room));
    window.location.href = 'room-details.html';
  }
};
