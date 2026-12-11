
/* =========================================
   EV MOTORS - JAVASCRIPT
   FRONTEND VEHICLE CATALOGUE
   ========================================= */


// =========================================
// 1. WEBSITE CONFIGURATION
// =========================================

const CONFIG = {
    currency: "USD",
    depositPercentage: 20,
    paymentMonths: 48,
    customerEmail: "brittanysantrice@gmail.com"
};

const vehicleGrid = document.getElementById("vehicleGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const vehicleCount = document.getElementById("vehicleCount");

const modal = document.getElementById("vehicleModal");
const modalClose = document.getElementById("modalClose");


// =========================================
// 2. VEHICLE IMAGE COLLECTION
// =========================================

const images = {
    sedan:
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",

    suv:
    "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",

    luxury:
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",

    pickup:
    "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=85",

    sports:
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",

    electric:
    "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85"
};


// =========================================
// 3. VEHICLE DATABASE
// 30 DEMONSTRATION CONFIGURATIONS
// =========================================

const vehicles = [

    // ELECTRIC SEDAN COLLECTION

    {
        id: 1,
        name: "E1 Sedan Standard",
        category: "Sedan",
        price: 30000,
        range: "350 km",
        acceleration: "6.2 seconds",
        description: "An elegant everyday electric sedan designed for comfort, efficiency and modern urban mobility.",
        image: images.sedan
    },

    {
        id: 2,
        name: "E1 Sedan Long Range",
        category: "Sedan",
        price: 38000,
        range: "480 km",
        acceleration: "5.8 seconds",
        description: "Extended driving range with an efficient electric powertrain and a refined cabin.",
        image: images.electric
    },

    {
        id: 3,
        name: "E1 Sedan Premium",
        category: "Sedan",
        price: 39000,
        range: "500 km",
        acceleration: "5.1 seconds",
        description: "Premium interior finishes, advanced comfort and an elegant electric driving experience.",
        image: images.luxury
    },

    {
        id: 4,
        name: "E1 Sedan AWD",
        category: "Sedan",
        price: 44000,
        range: "520 km",
        acceleration: "4.6 seconds",
        description: "Dual-motor all-wheel drive with confident road handling and impressive performance.",
        image: images.sedan
    },

    {
        id: 5,
        name: "E1 Sedan Performance",
        category: "Sedan",
        price: 45000,
        range: "490 km",
        acceleration: "3.8 seconds",
        description: "A performance-focused electric sedan built for responsive acceleration and precision.",
        image: images.sports
    },

    {
        id: 6,
        name: "E1 Sedan Signature",
        category: "Sedan",
        price: 55000,
        range: "550 km",
        acceleration: "3.9 seconds",
        description: "A distinctive luxury sedan featuring premium materials and advanced electric technology.",
        image: images.luxury
    },


    // ELECTRIC SUV COLLECTION

    {
        id: 7,
        name: "E2 SUV Standard",
        category: "SUV",
        price: 38000,
        range: "400 km",
        acceleration: "6.5 seconds",
        description: "A practical electric SUV offering everyday comfort, versatile storage and modern styling.",
        image: images.suv
    },

    {
        id: 8,
        name: "E2 SUV Long Range",
        category: "SUV",
        price: 43000,
        range: "510 km",
        acceleration: "5.9 seconds",
        description: "An extended-range SUV designed for longer journeys and comfortable family transportation.",
        image: images.electric
    },

    {
        id: 9,
        name: "E2 SUV Premium",
        category: "SUV",
        price: 40000,
        range: "500 km",
        acceleration: "5.3 seconds",
        description: "A premium electric SUV with refined seating, advanced features and elegant styling.",
        image: images.luxury
    },

    {
        id: 10,
        name: "E2 SUV AWD",
        category: "SUV",
        price: 55000,
        range: "530 km",
        acceleration: "4.8 seconds",
        description: "All-wheel drive electric performance combined with spacious seating and everyday utility.",
        image: images.suv
    },

    {
        id: 11,
        name: "E2 SUV Performance",
        category: "SUV",
        price: 51000,
        range: "480 km",
        acceleration: "3.9 seconds",
        description: "Sport-inspired electric SUV performance with impressive acceleration and responsive handling.",
        image: images.sports
    },

    {
        id: 12,
        name: "E2 SUV Seven Seat",
        category: "SUV",
        price: 65000,
        range: "490 km",
        acceleration: "4.9 seconds",
        description: "A spacious seven-seat electric SUV designed for families and long-distance journeys.",
        image: images.suv
    },


    // LUXURY SEDAN COLLECTION

    {
        id: 13,
        name: "E3 Luxury Standard",
        category: "Luxury",
        price: 61000,
        range: "520 km",
        acceleration: "4.5 seconds",
        description: "An executive electric vehicle with sophisticated exterior design and a comfortable cabin.",
        image: images.luxury
    },

    {
        id: 14,
        name: "E3 Luxury Long Range",
        category: "Luxury",
        price: 65000,
        range: "610 km",
        acceleration: "4.2 seconds",
        description: "Extended electric driving range combined with luxury appointments and refined performance.",
        image: images.electric
    },

    {
        id: 15,
        name: "E3 Luxury Premium AWD",
        category: "Luxury",
        price: 68000,
        range: "570 km",
        acceleration: "3.8 seconds",
        description: "A premium all-wheel drive electric sedan with advanced technology and interior comfort.",
        image: images.luxury
    },

    {
        id: 16,
        name: "E3 Luxury Performance",
        category: "Luxury",
        price: 79000,
        range: "550 km",
        acceleration: "3.2 seconds",
        description: "Luxury design meets high-performance electric engineering and exceptional road dynamics.",
        image: images.sports
    },

    {
        id: 17,
        name: "E3 Luxury Executive",
        category: "Luxury",
        price: 80000,
        range: "600 km",
        acceleration: "3.5 seconds",
        description: "An executive-focused electric sedan with sophisticated technology and premium finishes.",
        image: images.luxury
    },

    {
        id: 18,
        name: "E3 Luxury Signature",
        category: "Luxury",
        price: 82000,
        range: "620 km",
        acceleration: "3.1 seconds",
        description: "A flagship luxury demonstration model combining electric performance and elegant design.",
        image: images.electric
    },


    // LUXURY SUV COLLECTION

    {
        id: 19,
        name: "E4 Luxury SUV Standard",
        category: "Luxury",
        price: 60000,
        range: "500 km",
        acceleration: "4.9 seconds",
        description: "A sophisticated luxury SUV offering comfortable seating and contemporary electric mobility.",
        image: images.suv
    },

    {
        id: 20,
        name: "E4 Luxury SUV Long Range",
        category: "Luxury",
        price: 72000,
        range: "620 km",
        acceleration: "4.5 seconds",
        description: "An extended-range premium SUV created for comfort and longer-distance electric travel.",
        image: images.electric
    },

    {
        id: 21,
        name: "E4 Luxury SUV AWD",
        category: "Luxury",
        price: 70000,
        range: "580 km",
        acceleration: "3.9 seconds",
        description: "A luxury all-wheel drive SUV with impressive road stability and advanced features.",
        image: images.luxury
    },

    {
        id: 22,
        name: "E4 Luxury SUV Performance",
        category: "Luxury",
        price: 90000,
        range: "540 km",
        acceleration: "3.4 seconds",
        description: "A high-performance electric SUV designed for drivers seeking luxury and power.",
        image: images.sports
    },

    {
        id: 23,
        name: "E4 Luxury SUV Six Seat",
        category: "Luxury",
        price: 99000,
        range: "560 km",
        acceleration: "4.0 seconds",
        description: "A premium six-seat electric SUV with spacious interiors and advanced comfort features.",
        image: images.suv
    },

    {
        id: 24,
        name: "E4 Luxury SUV Seven Seat",
        category: "Luxury",
        price: 900000,
        range: "570 km",
        acceleration: "4.2 seconds",
        description: "A large luxury electric SUV with three-row seating and versatile passenger space.",
        image: images.luxury
    },


    // ELECTRIC PICKUP COLLECTION

    {
        id: 25,
        name: "E5 Pickup Standard",
        category: "Pickup",
        price: 50000,
        range: "400 km",
        acceleration: "6.0 seconds",
        description: "An electric utility pickup designed for daily work, practical transport and versatility.",
        image: images.pickup
    },

    {
        id: 26,
        name: "E5 Pickup Dual Motor",
        category: "Pickup",
        price: 61000,
        range: "450 km",
        acceleration: "4.8 seconds",
        description: "A dual-motor electric pickup designed for demanding driving and everyday utility.",
        image: images.pickup
    },

    {
        id: 27,
        name: "E5 Pickup Long Range",
        category: "Pickup",
        price: 70000,
        range: "520 km",
        acceleration: "4.6 seconds",
        description: "Extended electric range with practical storage and a modern utility-focused design.",
        image: images.electric
    },


    // SPORTS CAR COLLECTION

    {
        id: 28,
        name: "E6 Grand Touring",
        category: "Sports",
        price: 111000,
        range: "580 km",
        acceleration: "3.0 seconds",
        description: "A premium electric grand tourer combining performance, aerodynamic design and comfort.",
        image: images.sports
    },

    {
        id: 29,
        name: "E6 Performance GT",
        category: "Sports",
        price: 100000,
        range: "550 km",
        acceleration: "2.6 seconds",
        description: "A performance-oriented electric sports car designed for responsive acceleration and handling.",
        image: images.sports
    },

    {
        id: 30,
        name: "E6 Signature GT",
        category: "Sports",
        price: 130000,
        range: "620 km",
        acceleration: "2.4 seconds",
        description: "A flagship electric grand touring demonstration model with premium design and performance.",
        image: images.luxury
    }

];


// =========================================
// 4. CURRENCY FORMATTER
// =========================================

function formatMoney(amount) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: CONFIG.currency,
        maximumFractionDigits: 2
    }).format(amount);

}


// =========================================
// 5. PAYMENT CALCULATOR
// =========================================

function calculatePayment(price) {

    const deposit =
        price * (CONFIG.depositPercentage / 100);

    const balance =
        price - deposit;

    const monthly =
        balance / CONFIG.paymentMonths;

    return {
        total: price,
        deposit: deposit,
        balance: balance,
        monthly: monthly
    };

}


// =========================================
// 6. VEHICLE CARD GENERATOR
// =========================================

function createVehicleCard(vehicle) {

    const payment = calculatePayment(vehicle.price);

    return `

        <article class="vehicle-card">

            <img
                src="${vehicle.image}"
                alt="${vehicle.name}"
                class="vehicle-image"
                loading="lazy"
            >

            <div class="vehicle-information">

                <p class="vehicle-type">
                    ${vehicle.category} | EV MOTORS
                </p>

                <h3>${vehicle.name}</h3>

                <p class="vehicle-description">
                    ${vehicle.description}
                </p>

                <div class="vehicle-range">

                    <span>Range: ${vehicle.range}</span>

                    <span>0-100: ${vehicle.acceleration}</span>

                </div>

                <p class="vehicle-price">
                    ${formatMoney(payment.total)}
                </p>

                <div class="payment-information">

                    <p>
                        <span>Total amount</span>
                        <strong>${formatMoney(payment.total)}</strong>
                    </p>

                    <p>
                        <span>First instalment (20%)</span>
                        <strong>${formatMoney(payment.deposit)}</strong>
                    </p>

                    <p>
                        <span>Remaining balance</span>
                        <strong>${formatMoney(payment.balance)}</strong>
                    </p>

                    <p class="monthly-payment">
                        <span>Monthly x 48</span>
                        <strong>${formatMoney(payment.monthly)}</strong>
                    </p>

                </div>

                <p class="payment-note">
                    Illustrative 0% interest calculation.
                    Taxes and other fees excluded.
                    Monthly payment is rounded to 2 decimal places.
                </p>

                <div class="vehicle-buttons">

                    <button
                        class="details-button"
                        data-action="details"
                        data-id="${vehicle.id}"
                    >
                        View Vehicle Details
                    </button>

                    <a
                        class="enquire-button"
                        href="${createEmailLink(vehicle)}"
                    >
                        Enquire About This Model
                    </a>

                </div>

            </div>

        </article>

    `;

}


// =========================================
// 7. CUSTOMER ENQUIRY EMAIL
// =========================================

function createEmailLink(vehicle) {

    const subject = encodeURIComponent(
        `Enquiry About ${vehicle.name}`
    );

    const payment = calculatePayment(vehicle.price);

    const body = encodeURIComponent(
        `Hello EV Motors Customer Service,

I am interested in the following vehicle:

Vehicle: ${vehicle.name}
Category: ${vehicle.category}
Total price: ${formatMoney(payment.total)}
First instalment: ${formatMoney(payment.deposit)}
Monthly instalment: ${formatMoney(payment.monthly)}
Payment duration: ${CONFIG.paymentMonths} months.

Kindly provide further information about this vehicle.

Thank you.`
    );

    return `mailto:${CONFIG.customerEmail}?subject=${subject}&body=${body}`;

}


// =========================================
// 8. DISPLAY VEHICLES
// =========================================

function displayVehicles(list) {

    vehicleCount.textContent = list.length;

    if (list.length === 0) {

        vehicleGrid.innerHTML = `
            <p class="loading">
                No matching vehicles found.
                Please try another search.
            </p>
        `;

        return;

    }

    vehicleGrid.innerHTML = list
        .map(vehicle => createVehicleCard(vehicle))
        .join("");

}


// =========================================
// 9. SEARCH VEHICLES
// =========================================

function searchVehicles() {

    const searchTerm =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const filteredVehicles = vehicles.filter(vehicle => {

        const matchesSearch =
            vehicle.name.toLowerCase().includes(searchTerm) ||
            vehicle.category.toLowerCase().includes(searchTerm) ||
            vehicle.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            vehicle.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayVehicles(filteredVehicles);

}

searchInput.addEventListener("input", searchVehicles);

categoryFilter.addEventListener("change", searchVehicles);


// =========================================
// 10. VEHICLE DETAILS MODAL
// =========================================

function openVehicleDetails(id) {

    const vehicle = vehicles.find(item => item.id === id);

    if (!vehicle) return;

    const payment = calculatePayment(vehicle.price);

    document.getElementById("modalImage").src = vehicle.image;

    document.getElementById("modalImage").alt = vehicle.name;

    document.getElementById("modalCategory").textContent =
        vehicle.category;

    document.getElementById("modalTitle").textContent =
        vehicle.name;

    document.getElementById("modalDescription").textContent =
        vehicle.description;

    document.getElementById("modalSpecs").innerHTML = `

        <div>
            Driving range
            <strong>${vehicle.range}</strong>
        </div>

        <div>
            Acceleration
            <strong>${vehicle.acceleration}</strong>
        </div>

        <div>
            Category
            <strong>${vehicle.category}</strong>
        </div>

    `;

    document.getElementById("modalTotal").textContent =
        formatMoney(payment.total);

    document.getElementById("modalDeposit").textContent =
        formatMoney(payment.deposit);

    document.getElementById("modalBalance").textContent =
        formatMoney(payment.balance);

    document.getElementById("modalMonthly").textContent =
        formatMoney(payment.monthly);

    document.getElementById("modalEnquiry").href =
        createEmailLink(vehicle);

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}


// =========================================
// 11. VEHICLE CARD BUTTON EVENTS
// =========================================

vehicleGrid.addEventListener("click", function(event) {

    const button = event.target.closest(
        '[data-action="details"]'
    );

    if (!button) return;

    const vehicleId = Number(button.dataset.id);

    openVehicleDetails(vehicleId);

});


// =========================================
// 12. CLOSE MODAL
// =========================================

function closeModal() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }

});


// =========================================
// 13. MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

});


// Close mobile menu after selecting a link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.textContent = "☰";

    });

});


// =========================================
// 14. AUTOMATIC COPYRIGHT YEAR
// =========================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =========================================
// 15. INITIALIZE WEBSITE
// =========================================

displayVehicles(vehicles);

console.log("EV MOTORS website successfully loaded.");

console.log(
    `Total demonstration vehicles: ${vehicles.length}`
);

console.log(
    "Vehicle payment calculator is active."
);
