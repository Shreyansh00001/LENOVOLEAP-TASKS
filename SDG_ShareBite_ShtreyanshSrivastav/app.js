/* ========================================================
   SHAREBITE - APPLICATION LOGIC & STATE MANAGEMENT
   ======================================================== */

// Initial Seed Data for Food Listings
const DEFAULT_LISTINGS = [
    {
        id: "lst-001",
        title: "Assorted Veggie Sandwiches",
        donor: "Downtown Gourmet Cafe",
        category: "cooked",
        diet: "veg",
        quantity: 12,
        expiryHours: 2.5,
        createdTime: Date.now(),
        address: "102 Elm St, Downtown Core",
        instructions: "Ask for Sarah at the pickup counter. Bring your own carrier bag if possible.",
        distance: 0.8,
        latX: 450, // Coordinates on our 800x600 SVG map
        latY: 180,
        claimed: false
    },
    {
        id: "lst-002",
        title: "Organic Apples & Bananas",
        donor: "Central Fresh Market",
        category: "fresh",
        diet: "vegan",
        quantity: 35,
        expiryHours: 24,
        createdTime: Date.now(),
        address: "405 Pine Ave, Greenwood Park",
        instructions: "Crates are ready at the loading dock. Ring the service bell.",
        distance: 1.5,
        latX: 180,
        latY: 110,
        claimed: false
    },
    {
        id: "lst-003",
        title: "Surplus Sourdough & Baguettes",
        donor: "Artisan Oven Bakery",
        category: "bakery",
        diet: "vegan",
        quantity: 20,
        expiryHours: 4,
        createdTime: Date.now(),
        address: "88 River Rd, Riverdale Plaza",
        instructions: "Baked fresh this morning, excellent condition. Clean packaging.",
        distance: 3.2,
        latX: 680,
        latY: 480,
        claimed: false
    },
    {
        id: "lst-004",
        title: "Family Rice & Chicken Bowls",
        donor: "Spicy Grill House",
        category: "cooked",
        diet: "nonveg",
        quantity: 8,
        expiryHours: 1.5,
        createdTime: Date.now(),
        address: "32 West St, West End Residential",
        instructions: "Hot-packed in sealed takeaway containers. Keep refrigerated if not eaten immediately.",
        distance: 2.1,
        latX: 220,
        latY: 340,
        claimed: false
    },
    {
        id: "lst-005",
        title: "Canned Soups & Pantry Pack",
        donor: "Community Food Drive",
        category: "groceries",
        diet: "veg",
        quantity: 15,
        expiryHours: 48,
        createdTime: Date.now(),
        address: "Civic Center Hub, Downtown Core",
        instructions: "Canned tomato soup, beans, and dry pasta packs. Drop by reception.",
        distance: 0.4,
        latX: 380,
        latY: 220,
        claimed: false
    },
    {
        id: "lst-006",
        title: "Gluten-Free Oat Muffins",
        donor: "The Daily Grind Cafe",
        category: "bakery",
        diet: "veg",
        quantity: 16,
        expiryHours: 6,
        createdTime: Date.now(),
        address: "512 Pine Ave, Greenwood Park",
        instructions: "Individually wrapped. Ask for the manager on duty.",
        distance: 1.9,
        latX: 140,
        latY: 250,
        claimed: false
    }
];

// App State Object
const state = {
    currentRole: "recipient", // "recipient" or "donor"
    listings: [],
    claims: [],
    metrics: {
        mealsRescued: 14280,
        co2Saved: 35700,
        partnersCount: 186,
        activeClaims: 0
    },
    filters: {
        category: "all",
        diet: "all",
        search: ""
    },
    sortBy: "expiry",
    selectedMapListingId: null
};

// Initialize App
function initApp() {
    loadStateFromStorage();
    setupEventListeners();
    updateRoleUI();
    renderAll();
    animateDashboardStats(true);
}

// Load State from LocalStorage or Seed Defaults
function loadStateFromStorage() {
    // 1. Food Listings
    const storedListings = localStorage.getItem("sb_listings");
    if (storedListings) {
        state.listings = JSON.parse(storedListings);
    } else {
        state.listings = [...DEFAULT_LISTINGS];
        saveListingsToStorage();
    }

    // 2. Claims
    const storedClaims = localStorage.getItem("sb_claims");
    state.claims = storedClaims ? JSON.parse(storedClaims) : [];

    // 3. Metrics
    const storedMetrics = localStorage.getItem("sb_metrics");
    if (storedMetrics) {
        state.metrics = JSON.parse(storedMetrics);
    } else {
        state.metrics.activeClaims = state.claims.length;
        saveMetricsToStorage();
    }
    
    // Ensure active claim metric matches current claims count
    state.metrics.activeClaims = state.claims.length;
}

function saveListingsToStorage() {
    localStorage.setItem("sb_listings", JSON.stringify(state.listings));
}

function saveClaimsToStorage() {
    localStorage.setItem("sb_claims", JSON.stringify(state.claims));
}

function saveMetricsToStorage() {
    localStorage.setItem("sb_metrics", JSON.stringify(state.metrics));
}

// ==========================================
// NAVIGATION & DOM ELEMENTS
// ==========================================
const btnRoleRecipient = document.getElementById("btnRoleRecipient");
const btnRoleDonor = document.getElementById("btnRoleDonor");
const btnSwitchToDonor = document.getElementById("btnSwitchToDonor");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const foodSearchInput = document.getElementById("foodSearchInput");
const categoryFilters = document.getElementById("categoryFilters");
const dietaryFilters = document.getElementById("dietaryFilters");
const listingsGrid = document.getElementById("listingsGrid");
const listingsCount = document.getElementById("listingsCount");
const sortBySelect = document.getElementById("sortBy");
const mapMarkersContainer = document.getElementById("mapMarkers");
const mapPopup = document.getElementById("mapPopup");
const activeClaimsSection = document.getElementById("active-claims");
const claimsListGrid = document.getElementById("claimsListGrid");
const donationForm = document.getElementById("donationForm");
const toastNotification = document.getElementById("toastNotification");

// Setup Event Handlers
function setupEventListeners() {
    // Role Toggles
    btnRoleRecipient.addEventListener("click", () => switchRole("recipient"));
    btnRoleDonor.addEventListener("click", () => switchRole("donor"));
    btnSwitchToDonor.addEventListener("click", () => {
        switchRole("donor");
        document.getElementById("donate").scrollIntoView({ behavior: "smooth" });
    });

    // Mobile Nav Toggle
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("show");
    });
    
    // Close mobile nav when link is clicked
    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("show");
        });
    });

    // Filtering & Sorting
    foodSearchInput.addEventListener("input", (e) => {
        state.filters.search = e.target.value.trim().toLowerCase();
        renderListings();
        renderMapMarkers();
    });

    categoryFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-tag")) {
            categoryFilters.querySelectorAll(".filter-tag").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            state.filters.category = e.target.dataset.category;
            renderListings();
            renderMapMarkers();
        }
    });

    dietaryFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-tag")) {
            dietaryFilters.querySelectorAll(".filter-tag").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            state.filters.diet = e.target.dataset.diet;
            renderListings();
            renderMapMarkers();
        }
    });

    sortBySelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderListings();
    });

    // Donation Form Submission
    donationForm.addEventListener("submit", handleDonationSubmit);

    // Form warning for Recipient View
    document.querySelectorAll(".btn-trigger-donate").forEach(btn => {
        btn.addEventListener("click", (e) => {
            if (state.currentRole !== "donor") {
                showToast("Switch Mode First", "Please switch to Donor mode at the top menu to share surplus food.", "info");
                // Don't prevent default, let scroll happen so they see the notice
            }
        });
    });

    // Close Toast
    document.getElementById("toastClose").addEventListener("click", () => {
        toastNotification.classList.add("hidden");
    });
}

// Switch Active Role (Donor vs. Recipient)
function switchRole(role) {
    state.currentRole = role;
    
    if (role === "recipient") {
        btnRoleRecipient.classList.add("active");
        btnRoleDonor.classList.remove("active");
        donationForm.classList.add("recipient-locked");
    } else {
        btnRoleRecipient.classList.remove("active");
        btnRoleDonor.classList.add("active");
        donationForm.classList.remove("recipient-locked");
    }

    updateRoleUI();
    renderAll();
    showToast("Mode Switched", `Switched to ${role === "donor" ? "Donor View" : "Recipient View"}.`, "success");
}

// Update components based on role
function updateRoleUI() {
    const donorNotice = document.querySelector(".donor-view-notice");
    const submitBtn = document.getElementById("btnSubmitDonation");
    
    if (state.currentRole === "recipient") {
        donorNotice.classList.remove("hidden");
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Switch Mode to Post Donation`;
    } else {
        donorNotice.classList.add("hidden");
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> Post Food Donation`;
    }
}

// ==========================================
// RENDER PIPELINE
// ==========================================
function renderAll() {
    renderListings();
    renderMapMarkers();
    renderClaims();
}

// Calculate remaining time for a listing
function getRemainingTimeText(listing) {
    const expiryMs = listing.expiryHours * 60 * 60 * 1000;
    const elapsed = Date.now() - listing.createdTime;
    const remaining = expiryMs - elapsed;

    if (remaining <= 0) {
        return "Expired";
    }

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
        return `${hours}h ${mins}m left`;
    }
    return `${mins}m left`;
}

// Filter and Sort Listings helper
function getFilteredAndSortedListings() {
    return state.listings
        .filter(lst => {
            // Exclude already claimed items from general list
            if (lst.claimed) return false;

            // Check category filter
            if (state.filters.category !== "all" && lst.category !== state.filters.category) return false;

            // Check dietary filter
            if (state.filters.diet !== "all" && lst.diet !== state.filters.diet) return false;

            // Check search keyword
            if (state.filters.search) {
                const keyword = state.filters.search;
                return lst.title.toLowerCase().includes(keyword) || 
                       lst.donor.toLowerCase().includes(keyword) || 
                       lst.address.toLowerCase().includes(keyword);
            }

            // Exclude truly expired ones (elapsed > expiry duration)
            const expiryMs = lst.expiryHours * 60 * 60 * 1000;
            if (Date.now() - lst.createdTime > expiryMs) return false;

            return true;
        })
        .sort((a, b) => {
            if (state.sortBy === "distance") {
                return a.distance - b.distance;
            } else if (state.sortBy === "quantity") {
                return b.quantity - a.quantity;
            } else {
                // Default: Soonest Expiry
                const remainingA = (a.expiryHours * 60 * 60 * 1000) - (Date.now() - a.createdTime);
                const remainingB = (b.expiryHours * 60 * 60 * 1000) - (Date.now() - b.createdTime);
                return remainingA - remainingB;
            }
        });
}

// Render the Listings Feed List
function renderListings() {
    const listToRender = getFilteredAndSortedListings();
    listingsCount.textContent = `Showing ${listToRender.length} available offers`;

    if (listToRender.length === 0) {
        listingsGrid.innerHTML = `
            <div class="empty-state text-center" style="padding: 48px 24px; color: var(--text-muted);">
                <i class="fa-solid fa-cookie-bite" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-light);"></i>
                <h3>No Food Listings Found</h3>
                <p>Try clearing filters or search terms. Be the first to share surplus food!</p>
            </div>
        `;
        return;
    }

    listingsGrid.innerHTML = listToRender.map(lst => {
        const timeRemaining = getRemainingTimeText(lst);
        const emojiMap = {
            cooked: '<i class="fa-solid fa-bowl-hot"></i>',
            groceries: '<i class="fa-solid fa-basket-shopping"></i>',
            bakery: '<i class="fa-solid fa-bread-slice"></i>',
            fresh: '<i class="fa-solid fa-lemon"></i>'
        };

        const isClaimed = lst.claimed;

        return `
            <div class="food-card ${isClaimed ? 'claimed' : ''}" data-id="${lst.id}">
                <div class="food-avatar bg-amber-soft">
                    ${emojiMap[lst.category] || '<i class="fa-solid fa-utensils"></i>'}
                </div>
                <div class="food-details">
                    <div class="food-header-row">
                        <h3 class="food-title">${lst.title}</h3>
                        <span class="qty-pill">${lst.quantity} servings</span>
                    </div>
                    
                    <div class="badges-row">
                        <span class="badge badge-diet-${lst.diet}">${lst.diet === 'nonveg' ? 'Non-Veg' : lst.diet}</span>
                        <span class="badge badge-cat-${lst.category}">${lst.category === 'fresh' ? 'fresh produce' : lst.category}</span>
                    </div>

                    <p class="food-desc">${lst.instructions ? lst.instructions : 'Clean, edible surplus package.'}</p>
                    
                    <div class="food-meta">
                        <span class="meta-item"><i class="fa-solid fa-store"></i> ${lst.donor}</span>
                        <span class="meta-item"><i class="fa-solid fa-location-dot"></i> ${lst.distance} km away</span>
                        <span class="meta-item countdown"><i class="fa-solid fa-hourglass-half"></i> ${timeRemaining}</span>
                    </div>

                    <div class="food-action">
                        <span class="text-muted" style="font-size: 0.8rem;"><i class="fa-solid fa-map-pin"></i> ${lst.address}</span>
                        ${state.currentRole === 'recipient' 
                            ? `<button class="btn btn-secondary btn-small btn-claim" data-id="${lst.id}"><i class="fa-solid fa-hand-holding-heart"></i> Claim Food</button>`
                            : `<button class="btn btn-outline btn-small" disabled><i class="fa-solid fa-store"></i> My Listing</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Add event listeners to newly rendered claim buttons
    listingsGrid.querySelectorAll(".btn-claim").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const foodId = e.currentTarget.dataset.id;
            claimListing(foodId);
        });
    });
}

// Render Interactive Markers on SVG Map
function renderMapMarkers() {
    const listToRender = getFilteredAndSortedListings();
    mapMarkersContainer.innerHTML = "";

    listToRender.forEach(lst => {
        // Create an SVG group for each marker
        const markerGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        markerGroup.setAttribute("class", `map-marker ${state.selectedMapListingId === lst.id ? 'selected' : ''}`);
        markerGroup.setAttribute("data-id", lst.id);
        
        // Add animated ping radar
        const radar = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        radar.setAttribute("cx", lst.latX);
        radar.setAttribute("cy", lst.latY);
        radar.setAttribute("r", "16");
        radar.setAttribute("class", "radar");
        markerGroup.appendChild(radar);

        // Add actual map marker circle
        const pin = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        pin.setAttribute("cx", lst.latX);
        pin.setAttribute("cy", lst.latY);
        pin.setAttribute("r", "9");
        pin.setAttribute("class", "pin");
        markerGroup.appendChild(pin);

        // Click Event
        markerGroup.addEventListener("click", (e) => {
            e.stopPropagation();
            selectMapListing(lst);
        });

        mapMarkersContainer.appendChild(markerGroup);
    });

    // Close popup if clicking on map layout itself
    document.getElementById("simulatedMap").addEventListener("click", () => {
        closeMapPopup();
    });
}

// Select a Map listing & open dynamic popup
function selectMapListing(listing) {
    state.selectedMapListingId = listing.id;
    
    // Highlight marker
    document.querySelectorAll(".map-marker").forEach(m => {
        m.classList.remove("selected");
        if (m.dataset.id === listing.id) {
            m.classList.add("selected");
        }
    });

    // Build popup content
    mapPopup.innerHTML = `
        <button class="popup-close" id="btnPopupClose"><i class="fa-solid fa-xmark"></i></button>
        <h4 class="popup-title">${listing.title}</h4>
        <div class="popup-donor"><i class="fa-solid fa-store"></i> ${listing.donor}</div>
        <div class="popup-meta">
            <span><i class="fa-solid fa-location-dot"></i> ${listing.distance} km</span>
            <span><i class="fa-solid fa-pizza-slice"></i> ${listing.quantity} servings</span>
            <span style="color: #ef4444;"><i class="fa-solid fa-hourglass-half"></i> ${getRemainingTimeText(listing)}</span>
        </div>
        ${state.currentRole === 'recipient'
            ? `<button class="btn btn-secondary btn-small popup-btn" id="btnPopupClaim" data-id="${listing.id}"><i class="fa-solid fa-hand-holding-heart"></i> Claim surplus</button>`
            : `<button class="btn btn-outline btn-small popup-btn" disabled><i class="fa-solid fa-store"></i> My Listing</button>`
        }
    `;

    mapPopup.classList.remove("hidden");

    // Close button event
    document.getElementById("btnPopupClose").addEventListener("click", (e) => {
        e.stopPropagation();
        closeMapPopup();
    });

    // Claim button event in popup
    const popupClaimBtn = document.getElementById("btnPopupClaim");
    if (popupClaimBtn) {
        popupClaimBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            claimListing(listing.id);
            closeMapPopup();
        });
    }
}

function closeMapPopup() {
    mapPopup.classList.add("hidden");
    state.selectedMapListingId = null;
    document.querySelectorAll(".map-marker").forEach(m => m.classList.remove("selected"));
}

// ==========================================
// BUSINESS OPERATIONS (CLAIM & POST)
// ==========================================

// Claim a surplus food listing
function claimListing(id) {
    const listIndex = state.listings.findIndex(l => l.id === id);
    if (listIndex === -1) return;

    const listing = state.listings[listIndex];
    if (listing.claimed) {
        showToast("Already Claimed", "This surplus meal listing is no longer available.", "warning");
        return;
    }

    // Generate Claim Ticket
    const ticketCode = `SB-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`;
    const claimTicket = {
        claimId: `clm-${Date.now()}`,
        listingId: listing.id,
        title: listing.title,
        donor: listing.donor,
        address: listing.address,
        quantity: listing.quantity,
        ticketCode: ticketCode,
        claimedTime: Date.now(),
        expiryHours: listing.expiryHours
    };

    // Update States
    listing.claimed = true;
    state.claims.push(claimTicket);

    // Update Dashboard Metrics
    const originalMeals = state.metrics.mealsRescued;
    const originalCo2 = state.metrics.co2Saved;

    state.metrics.mealsRescued += listing.quantity;
    state.metrics.co2Saved += Math.round(listing.quantity * 2.5); // 2.5kg carbon offset per standard meal rescue
    state.metrics.activeClaims = state.claims.length;

    // Save
    saveListingsToStorage();
    saveClaimsToStorage();
    saveMetricsToStorage();

    // Render updates
    renderAll();
    
    // Smooth transitions
    animateDashboardStats(false, originalMeals, originalCo2);
    
    // Show Toast
    showToast("Food Rescued!", `You claimed "${listing.title}". Present code ${ticketCode} at pickup.`, "success");
    
    // Scroll to claimed tickets
    activeClaimsSection.classList.remove("hidden");
    activeClaimsSection.scrollIntoView({ behavior: "smooth" });
}

// Cancel Claim ticket
function cancelClaim(claimId) {
    const claimIndex = state.claims.findIndex(c => c.claimId === claimId);
    if (claimIndex === -1) return;

    const claim = state.claims[claimIndex];
    
    // Restore listing
    const listing = state.listings.find(l => l.id === claim.listingId);
    if (listing) {
        listing.claimed = false;
    }

    // Deduct from Metrics
    const originalMeals = state.metrics.mealsRescued;
    const originalCo2 = state.metrics.co2Saved;

    state.metrics.mealsRescued -= claim.quantity;
    state.metrics.co2Saved -= Math.round(claim.quantity * 2.5);
    
    // Remove claim
    state.claims.splice(claimIndex, 1);
    state.metrics.activeClaims = state.claims.length;

    // Save
    saveListingsToStorage();
    saveClaimsToStorage();
    saveMetricsToStorage();

    // Render
    renderAll();
    animateDashboardStats(false, originalMeals, originalCo2);

    showToast("Claim Cancelled", "The food reservation has been returned to the public feed.", "info");
}

// Render Claim Tickets
function renderClaims() {
    if (state.claims.length === 0) {
        activeClaimsSection.classList.add("hidden");
        return;
    }

    activeClaimsSection.classList.remove("hidden");
    claimsListGrid.innerHTML = state.claims.map(claim => {
        return `
            <div class="claim-ticket animate-up">
                <div class="ticket-header">
                    <h3 class="ticket-title">${claim.title}</h3>
                    <div class="ticket-donor"><i class="fa-solid fa-store"></i> ${claim.donor}</div>
                </div>
                <div class="ticket-body">
                    <div class="ticket-qr">
                        <i class="fa-solid fa-qrcode"></i>
                    </div>
                    <div class="ticket-details">
                        <span class="ticket-code-label">Pickup Verification Code</span>
                        <div class="ticket-code">${claim.ticketCode}</div>
                        <div class="ticket-address"><i class="fa-solid fa-location-dot"></i> ${claim.address}</div>
                    </div>
                </div>
                <div class="ticket-footer">
                    <span class="ticket-timer"><i class="fa-solid fa-clock"></i> Rescued: ${new Date(claim.claimedTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <button class="btn-cancel-claim" onclick="cancelClaim('${claim.claimId}')">
                        <i class="fa-solid fa-circle-xmark"></i> Cancel Claim
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

// Handle Donation Form Submit
function handleDonationSubmit(e) {
    e.preventDefault();

    if (state.currentRole !== "donor") {
        showToast("Access Denied", "Please toggle to Donor Mode to create food listings.", "warning");
        return;
    }

    const title = document.getElementById("foodTitle").value.trim();
    const category = document.getElementById("foodCategory").value;
    const diet = document.getElementById("dietaryType").value;
    const quantity = parseInt(document.getElementById("quantity").value);
    const expiryHours = parseFloat(document.getElementById("expiryHours").value);
    const donorName = document.getElementById("donorName").value.trim();
    const address = document.getElementById("pickupAddress").value.trim();
    const instructions = document.getElementById("instructions").value.trim();

    if (!title || !category || !diet || isNaN(quantity) || isNaN(expiryHours) || !donorName || !address) {
        showToast("Error", "Please fill out all mandatory form fields.", "warning");
        return;
    }

    // Generate random map coordinates inside city grid limits
    const latX = Math.floor(80 + Math.random() * 640);
    const latY = Math.floor(60 + Math.random() * 480);
    const distance = parseFloat((0.2 + Math.random() * 4.5).toFixed(1));

    const newListing = {
        id: `lst-${Date.now()}`,
        title,
        donor: donorName,
        category,
        diet,
        quantity,
        expiryHours,
        createdTime: Date.now(),
        address,
        instructions,
        distance,
        latX,
        latY,
        claimed: false
    };

    // Update States
    state.listings.unshift(newListing);
    state.metrics.partnersCount += 1; // Increment partner size if new donor
    
    // Save
    saveListingsToStorage();
    saveMetricsToStorage();

    // Render
    renderAll();
    animateDashboardStats(true);

    // Reset Form
    donationForm.reset();

    // Toast Notice & Scroll
    showToast("Donation Posted!", `Thank you! "${title}" is now available on the live map and feed.`, "success");
    
    // Scroll back to listings
    setTimeout(() => {
        document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
    }, 1200);
}

// ==========================================
// EFFECTS & INTERFACE FEEDBACK
// ==========================================

// Alert/Toast System
let toastTimer = null;
function showToast(title, text, type = "success") {
    const titleEl = document.getElementById("toastTitle");
    const textEl = document.getElementById("toastText");
    const iconEl = toastNotification.querySelector(".toast-icon");
    
    titleEl.textContent = title;
    textEl.textContent = text;

    // Icon & Color styling
    iconEl.className = "fa-solid toast-icon";
    if (type === "success") {
        iconEl.classList.add("fa-circle-check", "text-emerald");
    } else if (type === "warning") {
        iconEl.classList.add("fa-triangle-exclamation", "text-amber");
    } else {
        iconEl.classList.add("fa-circle-info", "text-blue");
    }

    toastNotification.classList.remove("hidden");

    // Auto close after 4 seconds
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastNotification.classList.add("hidden");
    }, 4500);
}

// Dashboard statistics count up animation
function animateDashboardStats(instant = false, prevMeals = 0, prevCo2 = 0) {
    const valMeals = document.getElementById("valMealsRescued");
    const valCo2 = document.getElementById("valCo2Saved");
    const valPartners = document.getElementById("valPartners");
    const valActive = document.getElementById("valActiveClaims");

    const targetMeals = state.metrics.mealsRescued;
    const targetCo2 = state.metrics.co2Saved;
    const targetPartners = state.metrics.partnersCount;
    const targetActive = state.metrics.activeClaims;

    // Simple static update if requested instantly
    if (instant) {
        valMeals.textContent = targetMeals.toLocaleString();
        valCo2.textContent = targetCo2.toLocaleString();
        valPartners.textContent = targetPartners.toLocaleString();
        valActive.textContent = targetActive.toLocaleString();
        return;
    }

    // Animate Meals
    animateNumber(valMeals, prevMeals || (targetMeals - 50), targetMeals, 1000);
    // Animate CO2
    animateNumber(valCo2, prevCo2 || (targetCo2 - 125), targetCo2, 1000);
    
    // Immediate for simple small digits
    valPartners.textContent = targetPartners.toLocaleString();
    valActive.textContent = targetActive.toLocaleString();
}

// General Number increment animation
function animateNumber(element, start, end, duration) {
    if (start === end) {
        element.textContent = end.toLocaleString();
        return;
    }
    
    const range = end - start;
    let current = start;
    const stepTime = Math.abs(Math.floor(duration / range));
    const increment = end > start ? 1 : -1;
    
    // Cap step time to avoid freezing
    const minStep = 15;
    const timeLimit = Math.max(stepTime, minStep);
    const jumpSize = Math.max(1, Math.round(range / (duration / timeLimit)));

    const timer = setInterval(() => {
        current += (end > start ? jumpSize : -jumpSize);
        if ((end > start && current >= end) || (end < start && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString();
    }, timeLimit);
}

// Initialize on window load
window.addEventListener("DOMContentLoaded", initApp);
