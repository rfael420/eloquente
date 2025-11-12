// Toast Notification System
function showToast(message, type = 'info', title = '', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.animation = `slideInRight 0.3s ease, fadeOut 0.3s ease ${(duration - 300) / 1000}s forwards`;
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            ${title ? `<div class="toast-title">${title}</div>` : ''}
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after duration
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }, duration);
}

// Confirmation Modal System
let confirmationResolve = null;

function showConfirmation(title, message) {
    return new Promise((resolve) => {
        confirmationResolve = resolve;
        const modal = document.getElementById('confirmationModal');
        const titleEl = document.getElementById('confirmationTitle');
        const messageEl = document.getElementById('confirmationMessage');
        
        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

function closeConfirmationModal(confirmed = false) {
    const modal = document.getElementById('confirmationModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    if (confirmationResolve) {
        confirmationResolve(confirmed);
        confirmationResolve = null;
    }
}

// Package Data Structure
const packages = [
    {
        id: 1,
        name: "Essentials Package",
        type: "Budget",
        pricePerPax: 500,
        minPax: 10,
        maxPax: 50,
        features: [
            "Buffet-style service",
            "3 main dishes",
            "2 side dishes",
            "Rice and bread",
            "Basic beverage service",
            "Basic table setup"
        ],
        description: "Perfect for small gatherings and casual events"
    },
    {
        id: 2,
        name: "Classic Package",
        type: "Standard",
        pricePerPax: 800,
        minPax: 20,
        maxPax: 100,
        features: [
            "Buffet-style service",
            "4 main dishes",
            "3 side dishes",
            "Soup or salad",
            "Rice and bread",
            "Beverage service",
            "Table setup with linens",
            "Basic decorations"
        ],
        description: "Ideal for medium-sized events and celebrations"
    },
    {
        id: 3,
        name: "Premium Package",
        type: "Premium",
        pricePerPax: 1200,
        minPax: 30,
        maxPax: 150,
        features: [
            "Buffet or plated service",
            "5 main dishes",
            "4 side dishes",
            "Soup and salad",
            "Dessert selection",
            "Premium beverages",
            "Elegant table setup",
            "Floral centerpieces",
            "Professional service staff"
        ],
        description: "Perfect for corporate events and special occasions"
    },
    {
        id: 4,
        name: "Luxury Package",
        type: "Luxury",
        pricePerPax: 1800,
        minPax: 50,
        maxPax: 200,
        features: [
            "Plated or buffet service",
            "6 main dishes",
            "5 side dishes",
            "Gourmet soup and salad",
            "Premium dessert selection",
            "Champagne and premium beverages",
            "Luxury table setup",
            "Elegant floral arrangements",
            "Professional waitstaff",
            "Event coordinator"
        ],
        description: "For the most prestigious events and weddings"
    },
    {
        id: 5,
        name: "Grand Package",
        type: "Grand",
        pricePerPax: 2500,
        minPax: 100,
        maxPax: 500,
        features: [
            "Full-service catering",
            "8 main dishes",
            "6 side dishes",
            "Gourmet appetizers",
            "Premium soup and salad bar",
            "Extensive dessert buffet",
            "Premium bar service",
            "Luxury table settings",
            "Custom floral designs",
            "Professional event team",
            "Live cooking stations",
            "Entertainment coordination"
        ],
        description: "The ultimate catering experience for grand events"
    },
    {
        id: 6,
        name: "Corporate Package",
        type: "Corporate",
        pricePerPax: 1000,
        minPax: 25,
        maxPax: 300,
        features: [
            "Professional buffet service",
            "4-5 main dishes",
            "3-4 side dishes",
            "Soup and salad",
            "Coffee and tea service",
            "Professional table setup",
            "Business-appropriate presentation",
            "Quick service for meetings",
            "Customizable menu options"
        ],
        description: "Designed specifically for corporate events and meetings"
    },
    {
        id: 7,
        name: "Wedding Package",
        type: "Wedding",
        pricePerPax: 1500,
        minPax: 50,
        maxPax: 250,
        features: [
            "Elegant plated or buffet service",
            "5-6 main dishes",
            "4-5 side dishes",
            "Gourmet appetizers",
            "Wedding cake coordination",
            "Premium bar service",
            "Elegant table settings",
            "Romantic floral arrangements",
            "Professional wedding coordinator",
            "Custom menu design",
            "Reception setup"
        ],
        description: "Make your special day unforgettable with our wedding package"
    },
    {
        id: 8,
        name: "Intimate Package",
        type: "Intimate",
        pricePerPax: 600,
        minPax: 10,
        maxPax: 30,
        features: [
            "Family-style or buffet service",
            "3-4 main dishes",
            "2-3 side dishes",
            "Soup or salad",
            "Beverage service",
            "Cozy table setup",
            "Personalized service"
        ],
        description: "Perfect for intimate gatherings and small celebrations"
    }
];

// DOM Elements
const filterForm = document.getElementById('filterForm');
const paxInput = document.getElementById('pax');
const budgetInput = document.getElementById('budget');
const packagesGrid = document.getElementById('packagesGrid');
const noPackagesMessage = document.getElementById('noPackagesMessage');
const packagesSection = document.getElementById('packagesSection');
const estimatedCost = document.getElementById('estimatedCost');
const costRange = document.getElementById('costRange');

// Default cost per person for auto-adjustment
const defaultCostPerPax = 800;
const minCostPerPax = 500;
const maxCostPerPax = 2500;

// Track if budget was manually set
let budgetManuallySet = false;

// Update estimated cost display
function updateEstimatedCost() {
    const pax = parseInt(paxInput.value) || 0;
    if (pax > 0 && estimatedCost && costRange) {
        const minCost = pax * minCostPerPax;
        const maxCost = pax * maxCostPerPax;
        costRange.textContent = `₱${minCost.toLocaleString()} - ₱${maxCost.toLocaleString()}`;
        estimatedCost.style.display = 'block';
    } else if (estimatedCost) {
        estimatedCost.style.display = 'none';
    }
}

// Update budget based on pax
function updateBudgetBasedOnPax() {
    const pax = parseInt(paxInput.value) || 0;
    if (pax > 0) {
        // Calculate suggested budget based on average cost per person
        const suggestedBudget = Math.ceil(pax * defaultCostPerPax / 1000) * 1000;
        
        // Only auto-adjust if budget wasn't manually set or if current budget is too low
        if (!budgetManuallySet || !budgetInput.value || parseInt(budgetInput.value) < suggestedBudget) {
            budgetInput.value = suggestedBudget;
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set default budget based on default pax
    if (paxInput.value) {
        updateBudgetBasedOnPax();
        updateEstimatedCost();
    }

    // Auto-adjust budget when pax changes
    paxInput.addEventListener('input', () => {
        updateBudgetBasedOnPax();
        updateEstimatedCost();
        updatePricesForPax();
    });
    
    // Track manual budget changes
    budgetInput.addEventListener('input', () => {
        budgetManuallySet = true;
        updateEstimatedCost();
    });
    
    // Form submission
    filterForm.addEventListener('submit', handleFormSubmit);
    
    // Initial display (optional - show all packages or hide)
    packagesGrid.style.display = 'none';
    noPackagesMessage.style.display = 'none';
});

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const pax = parseInt(paxInput.value);
    const budget = parseInt(budgetInput.value);
    
    if (!pax || !budget) {
        showToast('Please enter both number of guests and budget.', 'error', 'Missing Information');
        return;
    }
    
    // Filter packages
    const filteredPackages = filterPackages(pax, budget);
    
    // Display results
    displayPackages(filteredPackages, pax, budget);
}

// Filter packages based on pax and budget
function filterPackages(pax, budget) {
    return packages.filter(pkg => {
        // Check if pax is within package range
        const paxFits = pax >= pkg.minPax && pax <= pkg.maxPax;
        
        if (!paxFits) {
            return false;
        }
        
        // Calculate total price for this package
        const totalPrice = pkg.pricePerPax * pax;
        
        // Check if budget fits (allow 5% buffer for flexibility)
        const budgetFits = totalPrice <= budget * 1.05;
        
        return budgetFits;
    });
}

// Display packages
function displayPackages(filteredPackages, pax, budget) {
    // Hide both containers first
    packagesGrid.innerHTML = '';
    packagesGrid.style.display = 'none';
    noPackagesMessage.style.display = 'none';
    
    // Scroll to packages section
    packagesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Small delay for smooth transition
    setTimeout(() => {
        if (filteredPackages.length === 0) {
            // Show no packages message
            noPackagesMessage.style.display = 'block';
            packagesGrid.style.display = 'none';
        } else {
            // Sort packages by price per pax (ascending)
            filteredPackages.sort((a, b) => a.pricePerPax - b.pricePerPax);
            
            // Mark the best value package (lowest price per pax that fits)
            filteredPackages.forEach((pkg, index) => {
                if (index === 0 && filteredPackages.length > 1) {
                    pkg.featured = true;
                }
            });
            
            // Display packages
            filteredPackages.forEach((pkg, index) => {
                const packageCard = createPackageCard(pkg, pax, index);
                packagesGrid.appendChild(packageCard);
            });
            
            packagesGrid.style.display = 'grid';
            noPackagesMessage.style.display = 'none';
        }
    }, 100);
}

// Create package card
function createPackageCard(pkg, pax, index) {
    const card = document.createElement('div');
    card.className = `package-card ${pkg.featured ? 'featured' : ''}`;
    card.style.animationDelay = `${index * 0.1}s`;
    
    const totalPrice = pkg.pricePerPax * pax;
    const pricePerPerson = pkg.pricePerPax;
    
    card.innerHTML = `
        <div class="package-header">
            <h3 class="package-name">${pkg.name}</h3>
            <p class="package-type">${pkg.type}</p>
        </div>
        
        <div class="package-price">₱${totalPrice.toLocaleString()}</div>
        <p class="package-price-detail">₱${pricePerPerson.toLocaleString()} per person</p>
        
        <div class="package-capacity">
            Capacity: ${pkg.minPax} - ${pkg.maxPax} guests
        </div>
        
        <p class="package-description" style="color: #666; margin-bottom: 1rem; font-style: italic;">
            ${pkg.description}
        </p>
        
        <ul class="package-features">
            ${pkg.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        
        <div class="package-actions">
            <a href="contact.html?package=${pkg.id}&pax=${pax}&budget=${totalPrice}" class="btn-book">
                Book Now
            </a>
            <button class="btn-customize" onclick="openCustomizeModal(${pkg.id}, ${pax}, ${totalPrice})">
                Customize
            </button>
            <button class="btn-details" onclick="showPackageDetails(${pkg.id})">
                Details
            </button>
        </div>
    `;
    
    return card;
}

// Show package details (optional modal or alert)
function showPackageDetails(packageId) {
    const pkg = packages.find(p => p.id === packageId);
    if (!pkg) return;
    
    const pax = parseInt(paxInput.value) || pkg.minPax;
    const totalPrice = pkg.pricePerPax * pax;
    
    const details = `
Package: ${pkg.name}
Type: ${pkg.type}
Price: ₱${totalPrice.toLocaleString()} (₱${pkg.pricePerPax.toLocaleString()} per person)
Capacity: ${pkg.minPax} - ${pkg.maxPax} guests
Description: ${pkg.description}

Features:
${pkg.features.map(f => `• ${f}`).join('\n')}

Would you like to book this package?
    `;
    
    showConfirmation('Book Package', details).then((confirmed) => {
        if (confirmed) {
            window.location.href = `contact.html?package=${pkg.id}&pax=${pax}&budget=${totalPrice}`;
        }
    });
}

// Menu Items Database - Prices are TOTAL costs for the entire event (not per person)
const menuItems = {
    mainDishes: [
        { id: 'm1', name: 'Roasted Chicken', basePrice: 2500, category: 'mainDishes' },
        { id: 'm2', name: 'Beef Steak', basePrice: 3500, category: 'mainDishes' },
        { id: 'm3', name: 'Pork Belly (Lechon Kawali)', basePrice: 3000, category: 'mainDishes' },
        { id: 'm4', name: 'Grilled Fish', basePrice: 2000, category: 'mainDishes' },
        { id: 'm5', name: 'Beef Caldereta', basePrice: 3200, category: 'mainDishes' },
        { id: 'm6', name: 'Chicken Adobo', basePrice: 2200, category: 'mainDishes' },
        { id: 'm7', name: 'Pork Adobo', basePrice: 2400, category: 'mainDishes' },
        { id: 'm8', name: 'Beef Rendang', basePrice: 3800, category: 'mainDishes' },
        { id: 'm9', name: 'Crispy Pata', basePrice: 4200, category: 'mainDishes' },
        { id: 'm10', name: 'Roasted Pork (Lechon)', basePrice: 5000, category: 'mainDishes' },
        { id: 'm11', name: 'Beef Brisket', basePrice: 4000, category: 'mainDishes' },
        { id: 'm12', name: 'Grilled Pork Chops', basePrice: 2800, category: 'mainDishes' },
        { id: 'm13', name: 'Fish Fillet with Lemon Butter', basePrice: 2400, category: 'mainDishes' },
        { id: 'm14', name: 'Chicken Curry', basePrice: 2700, category: 'mainDishes' },
        { id: 'm15', name: 'Beef Kare-Kare', basePrice: 3600, category: 'mainDishes' }
    ],
    sideDishes: [
        { id: 's1', name: 'Steamed Rice', basePrice: 800, category: 'sideDishes' },
        { id: 's2', name: 'Garlic Rice', basePrice: 1000, category: 'sideDishes' },
        { id: 's3', name: 'Java Rice', basePrice: 1200, category: 'sideDishes' },
        { id: 's4', name: 'Vegetable Medley', basePrice: 1500, category: 'sideDishes' },
        { id: 's5', name: 'Mixed Vegetables', basePrice: 1300, category: 'sideDishes' },
        { id: 's6', name: 'Steamed Broccoli', basePrice: 1600, category: 'sideDishes' },
        { id: 's7', name: 'Roasted Potatoes', basePrice: 1800, category: 'sideDishes' },
        { id: 's8', name: 'Mashed Potatoes', basePrice: 2000, category: 'sideDishes' },
        { id: 's9', name: 'French Fries', basePrice: 1500, category: 'sideDishes' },
        { id: 's10', name: 'Corn on the Cob', basePrice: 1200, category: 'sideDishes' },
        { id: 's11', name: 'Ensaladang Talong', basePrice: 1000, category: 'sideDishes' },
        { id: 's12', name: 'Atchara (Pickled Papaya)', basePrice: 800, category: 'sideDishes' }
    ],
    soups: [
        { id: 'so1', name: 'Chicken Noodle Soup', basePrice: 2000, category: 'soups' },
        { id: 'so2', name: 'Beef Soup (Bulalo)', basePrice: 3000, category: 'soups' },
        { id: 'so3', name: 'Sinigang na Baboy', basePrice: 2500, category: 'soups' },
        { id: 'so4', name: 'Sinigang na Isda', basePrice: 2200, category: 'soups' },
        { id: 'so5', name: 'Pumpkin Soup', basePrice: 2100, category: 'soups' },
        { id: 'so6', name: 'Cream of Mushroom', basePrice: 2400, category: 'soups' },
        { id: 'so7', name: 'Corn Soup', basePrice: 1900, category: 'soups' }
    ],
    salads: [
        { id: 'sa1', name: 'Garden Salad', basePrice: 1500, category: 'salads' },
        { id: 'sa2', name: 'Caesar Salad', basePrice: 2000, category: 'salads' },
        { id: 'sa3', name: 'Fresh Fruit Salad', basePrice: 1800, category: 'salads' },
        { id: 'sa4', name: 'Coleslaw', basePrice: 1200, category: 'salads' },
        { id: 'sa5', name: 'Greek Salad', basePrice: 2200, category: 'salads' },
        { id: 'sa6', name: 'Macaroni Salad', basePrice: 1600, category: 'salads' }
    ],
    desserts: [
        { id: 'd1', name: 'Leche Flan', basePrice: 1500, category: 'desserts' },
        { id: 'd2', name: 'Halo-Halo', basePrice: 1800, category: 'desserts' },
        { id: 'd3', name: 'Buko Pandan', basePrice: 1600, category: 'desserts' },
        { id: 'd4', name: 'Fruit Cocktail', basePrice: 1400, category: 'desserts' },
        { id: 'd5', name: 'Mango Float', basePrice: 1900, category: 'desserts' },
        { id: 'd6', name: 'Cake Slice', basePrice: 2000, category: 'desserts' },
        { id: 'd7', name: 'Ice Cream', basePrice: 1300, category: 'desserts' },
        { id: 'd8', name: 'Gulaman (Jelly)', basePrice: 1000, category: 'desserts' },
        { id: 'd9', name: 'Panna Cotta', basePrice: 2200, category: 'desserts' },
        { id: 'd10', name: 'Tiramisu', basePrice: 2400, category: 'desserts' }
    ],
    beverages: [
        { id: 'b1', name: 'Iced Tea', basePrice: 800, category: 'beverages' },
        { id: 'b2', name: 'Fresh Fruit Juice', basePrice: 1200, category: 'beverages' },
        { id: 'b3', name: 'Soft Drinks', basePrice: 1000, category: 'beverages' },
        { id: 'b4', name: 'Bottled Water', basePrice: 600, category: 'beverages' },
        { id: 'b5', name: 'Coffee', basePrice: 1100, category: 'beverages' },
        { id: 'b6', name: 'Hot Tea', basePrice: 1000, category: 'beverages' },
        { id: 'b7', name: 'Lemonade', basePrice: 1100, category: 'beverages' },
        { id: 'b8', name: 'Calamansi Juice', basePrice: 1100, category: 'beverages' }
    ],
    appetizers: [
        { id: 'a1', name: 'Spring Rolls (Lumpia)', basePrice: 1200, category: 'appetizers' },
        { id: 'a2', name: 'Chicken Wings', basePrice: 2000, category: 'appetizers' },
        { id: 'a3', name: 'Fish Balls', basePrice: 1000, category: 'appetizers' },
        { id: 'a4', name: 'Chicken Empanada', basePrice: 1300, category: 'appetizers' },
        { id: 'a5', name: 'Vegetable Spring Rolls', basePrice: 1100, category: 'appetizers' },
        { id: 'a6', name: 'Fried Calamari', basePrice: 2300, category: 'appetizers' }
    ]
};

// Calculate price based on pax (scales with number of guests)
function calculateItemPrice(basePrice, pax) {
    // Price scales with pax but with diminishing returns
    // Base price is for ~20-30 pax, scales up/down from there
    const basePax = 25;
    if (pax <= basePax) {
        return Math.round(basePrice * (pax / basePax));
    } else {
        // For larger groups, price increases but not linearly
        const multiplier = 1 + ((pax - basePax) / basePax) * 0.7;
        return Math.round(basePrice * multiplier);
    }
}

// Customization state
let currentCustomization = {
    packageId: null,
    packageName: '',
    pax: 0,
    budget: 0,
    selectedItems: {
        mainDishes: [],
        sideDishes: [],
        soups: [],
        salads: [],
        desserts: [],
        beverages: [],
        appetizers: []
    }
};

// Open customization modal
function openCustomizeModal(packageId, pax, baseBudget) {
    const pkg = packages.find(p => p.id === packageId);
    if (!pkg) return;
    
    // Set current customization state
    currentCustomization.packageId = packageId;
    currentCustomization.packageName = pkg.name;
    currentCustomization.pax = pax;
    currentCustomization.budget = baseBudget;
    currentCustomization.selectedItems = {
        mainDishes: [],
        sideDishes: [],
        soups: [],
        salads: [],
        desserts: [],
        beverages: [],
        appetizers: []
    };
    
    // Update modal header
    document.getElementById('modalPackageName').textContent = `Customize: ${pkg.name}`;
    document.getElementById('summaryPackageName').textContent = pkg.name;
    document.getElementById('summaryPax').textContent = pax;
    document.getElementById('summaryBudget').textContent = `₱${baseBudget.toLocaleString()}`;
    
    // Render menu categories
    renderMenuCategories();
    
    // Update cost display
    updateCustomizationCost();
    
    // Show modal
    document.getElementById('customizeModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Update prices when pax changes (if modal is open)
function updatePricesForPax() {
    const modal = document.getElementById('customizeModal');
    if (modal && modal.classList.contains('active')) {
        // Update pax in customization state
        const newPax = parseInt(paxInput.value) || currentCustomization.pax;
        currentCustomization.pax = newPax;
        
        // Update summary display
        document.getElementById('summaryPax').textContent = newPax;
        
        // Re-render all categories to update prices
        renderMenuCategories();
        updateCustomizationCost();
    }
}

// Close customization modal
function closeCustomizeModal() {
    document.getElementById('customizeModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Render menu items for a category
function renderMenuItems(categoryKey) {
    const pax = currentCustomization.pax || 1;
    return menuItems[categoryKey].map(item => {
        const isSelected = currentCustomization.selectedItems[categoryKey].includes(item.id);
        const totalPrice = calculateItemPrice(item.basePrice, pax);
        return `
            <div class="menu-item ${isSelected ? 'selected' : ''}" data-item-id="${item.id}" data-category="${categoryKey}">
                <div class="menu-item-checkbox">
                    <input type="checkbox" ${isSelected ? 'checked' : ''} data-item-id="${item.id}" data-category="${categoryKey}">
                </div>
                <div class="menu-item-info">
                    <div class="menu-item-name">${item.name}</div>
                    <div class="menu-item-price">₱${totalPrice.toLocaleString()} total</div>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle menu item selection
function toggleMenuItem(itemId, category) {
    const selectedItems = currentCustomization.selectedItems[category];
    const index = selectedItems.indexOf(itemId);
    
    if (index > -1) {
        // Remove item
        selectedItems.splice(index, 1);
    } else {
        // Add item
        selectedItems.push(itemId);
    }
    
    // Re-render the category to update UI
    const categoryContainer = document.getElementById(`${category}Items`);
    if (categoryContainer) {
        categoryContainer.innerHTML = renderMenuItems(category);
        attachMenuItemListeners(categoryContainer);
    }
    
    // Update cost
    updateCustomizationCost();
}

// Attach event listeners to menu items
function attachMenuItemListeners(container) {
    const menuItemDivs = container.querySelectorAll('.menu-item');
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    
    menuItemDivs.forEach(div => {
        div.addEventListener('click', (e) => {
            // Don't toggle if clicking directly on checkbox (it will handle itself)
            if (e.target.type !== 'checkbox') {
                const checkbox = div.querySelector('input[type="checkbox"]');
                if (checkbox) {
                    checkbox.checked = !checkbox.checked;
                    const itemId = checkbox.dataset.itemId;
                    const category = checkbox.dataset.category;
                    toggleMenuItem(itemId, category);
                }
            }
        });
    });
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            const itemId = checkbox.dataset.itemId;
            const category = checkbox.dataset.category;
            const item = menuItems[category].find(i => i.id === itemId);
            if (item) {
                // Update state first
                const selectedItems = currentCustomization.selectedItems[category];
                const index = selectedItems.indexOf(itemId);
                if (checkbox.checked && index === -1) {
                    selectedItems.push(itemId);
                } else if (!checkbox.checked && index > -1) {
                    selectedItems.splice(index, 1);
                }
                // Update UI
                updateMenuItemUI(container, category);
                updateCustomizationCost();
            }
        });
    });
}

// Update menu item UI without full re-render
function updateMenuItemUI(container, category) {
    const pax = currentCustomization.pax || 1;
    const menuItemDivs = container.querySelectorAll('.menu-item');
    menuItemDivs.forEach(div => {
        const checkbox = div.querySelector('input[type="checkbox"]');
        if (checkbox) {
            const itemId = checkbox.dataset.itemId;
            const isSelected = currentCustomization.selectedItems[category].includes(itemId);
            checkbox.checked = isSelected;
            if (isSelected) {
                div.classList.add('selected');
            } else {
                div.classList.remove('selected');
            }
            
            // Update price display
            const item = menuItems[category].find(i => i.id === itemId);
            if (item) {
                const totalPrice = calculateItemPrice(item.basePrice, pax);
                const priceElement = div.querySelector('.menu-item-price');
                if (priceElement) {
                    priceElement.textContent = `₱${totalPrice.toLocaleString()} total`;
                }
            }
        }
    });
}

// Update renderMenuCategories to attach listeners
function renderMenuCategories() {
    const categoriesContainer = document.getElementById('customizeCategories');
    categoriesContainer.innerHTML = '';
    
    const categoryTitles = {
        mainDishes: 'Main Dishes',
        sideDishes: 'Side Dishes',
        soups: 'Soups',
        salads: 'Salads',
        desserts: 'Desserts',
        beverages: 'Beverages',
        appetizers: 'Appetizers'
    };
    
    Object.keys(menuItems).forEach(categoryKey => {
        const category = document.createElement('div');
        category.className = 'menu-category';
        category.setAttribute('data-category', categoryKey);
        category.innerHTML = `
            <h3 class="category-title">${categoryTitles[categoryKey]}</h3>
            <div class="menu-items-grid" id="${categoryKey}Items">
                ${renderMenuItems(categoryKey)}
            </div>
        `;
        categoriesContainer.appendChild(category);
        
        // Attach listeners to this category
        const itemsContainer = category.querySelector(`#${categoryKey}Items`);
        if (itemsContainer) {
            attachMenuItemListeners(itemsContainer);
        }
    });
}

// Update customization cost display
function updateCustomizationCost() {
    let totalCost = 0;
    const pax = currentCustomization.pax;
    const categoryTotals = {};
    
    // Calculate total cost and category totals
    Object.keys(currentCustomization.selectedItems).forEach(category => {
        let categoryTotal = 0;
        currentCustomization.selectedItems[category].forEach(itemId => {
            const item = menuItems[category].find(i => i.id === itemId);
            if (item) {
                const itemPrice = calculateItemPrice(item.basePrice, pax);
                totalCost += itemPrice;
                categoryTotal += itemPrice;
            }
        });
        categoryTotals[category] = categoryTotal;
    });
    
    // Update display
    document.getElementById('summaryTotalCost').textContent = `₱${totalCost.toLocaleString()}`;
    
    const remaining = currentCustomization.budget - totalCost;
    const remainingElement = document.getElementById('summaryRemaining');
    remainingElement.textContent = `₱${remaining.toLocaleString()}`;
    
    // Update remaining budget color
    if (remaining < 0) {
        remainingElement.classList.add('over-budget');
        remainingElement.classList.remove('under-budget');
    } else if (remaining < currentCustomization.budget * 0.1) {
        remainingElement.classList.add('under-budget');
        remainingElement.classList.remove('over-budget');
    } else {
        remainingElement.classList.remove('over-budget', 'under-budget');
    }
    
    // Update category totals display
    updateCategoryTotals(categoryTotals);
}

// Update category totals display
function updateCategoryTotals(categoryTotals) {
    const categoryTitles = {
        mainDishes: 'Main Dishes',
        sideDishes: 'Side Dishes',
        soups: 'Soups',
        salads: 'Salads',
        desserts: 'Desserts',
        beverages: 'Beverages',
        appetizers: 'Appetizers'
    };
    
    Object.keys(categoryTitles).forEach(categoryKey => {
        const categoryElement = document.querySelector(`.menu-category[data-category="${categoryKey}"]`);
        if (categoryElement) {
            let totalElement = categoryElement.querySelector('.category-total');
            const total = categoryTotals[categoryKey] || 0;
            
            if (total > 0) {
                if (!totalElement) {
                    totalElement = document.createElement('div');
                    totalElement.className = 'category-total';
                    const titleElement = categoryElement.querySelector('.category-title');
                    if (titleElement) {
                        titleElement.appendChild(totalElement);
                    }
                }
                totalElement.textContent = `Total: ₱${total.toLocaleString()}`;
                totalElement.style.display = 'inline-block';
            } else if (totalElement) {
                totalElement.style.display = 'none';
            }
        }
    });
}

// Reset customization
async function resetCustomization() {
    const confirmed = await showConfirmation('Reset Customization', 'Are you sure you want to reset all selections?');
    if (confirmed) {
        currentCustomization.selectedItems = {
            mainDishes: [],
            sideDishes: [],
            soups: [],
            salads: [],
            desserts: [],
            beverages: [],
            appetizers: []
        };
        renderMenuCategories();
        updateCustomizationCost();
    }
}

// Save customization
function saveCustomization() {
    const totalCost = calculateTotalCost();
    if (totalCost > currentCustomization.budget) {
        showToast('Your selections exceed the budget. Please remove some items or increase your budget.', 'warning', 'Budget Exceeded');
        return;
    }
    
    // Store customization in localStorage
    localStorage.setItem('customizedPackage', JSON.stringify({
        ...currentCustomization,
        totalCost: totalCost,
        selectedItemsList: getSelectedItemsList()
    }));
    
    showToast('Customization saved! You can proceed to book your customized package.', 'success', 'Saved');
}

// Calculate total cost
function calculateTotalCost() {
    let totalCost = 0;
    const pax = currentCustomization.pax;
    
    Object.keys(currentCustomization.selectedItems).forEach(category => {
        currentCustomization.selectedItems[category].forEach(itemId => {
            const item = menuItems[category].find(i => i.id === itemId);
            if (item) {
                totalCost += calculateItemPrice(item.basePrice, pax);
            }
        });
    });
    
    return totalCost;
}

// Get selected items list
function getSelectedItemsList() {
    const itemsList = [];
    const pax = currentCustomization.pax;
    Object.keys(currentCustomization.selectedItems).forEach(category => {
        currentCustomization.selectedItems[category].forEach(itemId => {
            const item = menuItems[category].find(i => i.id === itemId);
            if (item) {
                const totalPrice = calculateItemPrice(item.basePrice, pax);
                itemsList.push({
                    ...item,
                    totalPrice: totalPrice
                });
            }
        });
    });
    return itemsList;
}

// Book customized package
async function bookCustomizedPackage() {
    const totalCost = calculateTotalCost();
    
    if (totalCost === 0) {
        showToast('Please select at least one item to customize your package.', 'warning', 'No Items Selected');
        return;
    }
    
    // Check if budget is exceeded
    if (totalCost > currentCustomization.budget) {
        const exceedAmount = totalCost - currentCustomization.budget;
        const exceedPercentage = ((exceedAmount / currentCustomization.budget) * 100).toFixed(1);
        
        const message = `Your current selections total: ₱${totalCost.toLocaleString()}\n` +
            `Your budget: ₱${currentCustomization.budget.toLocaleString()}\n` +
            `Exceeded by: ₱${exceedAmount.toLocaleString()} (${exceedPercentage}%)\n\n` +
            `Would you like to proceed with exceeding the budget or adjust your dish selection?`;
        
        const userChoice = await showConfirmation('⚠️ Budget Exceeded', message);
        
        if (!userChoice) {
            // User wants to adjust - just return, they can modify selections
            return;
        }
        // User chose to exceed - continue with booking
    }
    
    // Close customization modal
    closeCustomizeModal();
    
    // Open booking form
    openBookingForm();
}

// Booking form state
let bookingData = {
    packageId: null,
    packageName: '',
    pax: 0,
    totalCost: 0,
    selectedItems: [],
    customerInfo: {}
};

// Reserved dates (stored in localStorage)
function getReservedDates() {
    const reserved = localStorage.getItem('reservedDates');
    return reserved ? JSON.parse(reserved) : [];
}

function saveReservedDate(date) {
    const reserved = getReservedDates();
    if (!reserved.includes(date)) {
        reserved.push(date);
        localStorage.setItem('reservedDates', JSON.stringify(reserved));
    }
}

// Open booking form
function openBookingForm() {
    const totalCost = calculateTotalCost();
    const selectedItems = getSelectedItemsList();
    const pkg = packages.find(p => p.id === currentCustomization.packageId);
    
    // Store booking data
    bookingData = {
        packageId: currentCustomization.packageId,
        packageName: currentCustomization.packageName,
        pax: currentCustomization.pax,
        totalCost: totalCost,
        selectedItems: selectedItems,
        customerInfo: {}
    };
    
    // Set minimum date to today
    const eventDateInput = document.getElementById('eventDate');
    if (eventDateInput) {
        const today = new Date().toISOString().split('T')[0];
        eventDateInput.setAttribute('min', today);
        
        // Block reserved dates
        blockReservedDates(eventDateInput);
    }
    
    // Show booking modal
    document.getElementById('bookingModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Show step 1
    document.getElementById('step1').style.display = 'block';
    document.getElementById('step2').style.display = 'none';
}

// Close booking modal
function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Block reserved dates in calendar
function blockReservedDates(dateInput) {
    const reservedDates = getReservedDates();
    dateInput.addEventListener('input', function() {
        const selectedDate = this.value;
        if (reservedDates.includes(selectedDate)) {
            showToast('This date is already reserved. Please select another date.', 'error', 'Date Unavailable');
            this.value = '';
        }
    });
}

// Proceed to payment step
function proceedToPayment() {
    const bookingForm = document.getElementById('bookingForm');
    
    // Validate form
    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }
    
    // Collect customer info
    bookingData.customerInfo = {
        name: document.getElementById('customerName').value,
        email: document.getElementById('customerEmail').value,
        phone: document.getElementById('customerPhone').value,
        location: document.getElementById('eventLocation').value,
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value,
        specialRequests: document.getElementById('specialRequests').value
    };
    
    // Check if date is reserved
    const reservedDates = getReservedDates();
    if (reservedDates.includes(bookingData.customerInfo.date)) {
        showToast('This date is already reserved. Please select another date.', 'error', 'Date Unavailable');
        return;
    }
    
    // Show step 2
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    
    // Display breakdown
    displayPackageBreakdown();
    
    // Calculate and display down payment
    const downPayment = Math.ceil(bookingData.totalCost * 0.3); // 30% down payment
    document.getElementById('downPaymentAmount').textContent = `₱${downPayment.toLocaleString()}`;
}

// Display package breakdown
function displayPackageBreakdown() {
    const breakdownContent = document.getElementById('breakdownContent');
    const pkg = packages.find(p => p.id === bookingData.packageId);
    
    let html = `
        <div class="breakdown-item">
            <span>Package:</span>
            <strong>${bookingData.packageName}</strong>
        </div>
        <div class="breakdown-item">
            <span>Number of Guests:</span>
            <strong>${bookingData.pax}</strong>
        </div>
    `;
    
    // Group items by category
    const categoryTitles = {
        mainDishes: 'Main Dishes',
        sideDishes: 'Side Dishes',
        soups: 'Soups',
        salads: 'Salads',
        desserts: 'Desserts',
        beverages: 'Beverages',
        appetizers: 'Appetizers'
    };
    
    const itemsByCategory = {};
    bookingData.selectedItems.forEach(item => {
        if (!itemsByCategory[item.category]) {
            itemsByCategory[item.category] = [];
        }
        itemsByCategory[item.category].push(item);
    });
    
    Object.keys(itemsByCategory).forEach(category => {
        const categoryTotal = itemsByCategory[category].reduce((sum, item) => sum + item.totalPrice, 0);
        html += `
            <div class="breakdown-category">
                <div class="breakdown-category-header">
                    <span>${categoryTitles[category]}</span>
                    <strong>₱${categoryTotal.toLocaleString()}</strong>
                </div>
                <ul class="breakdown-items-list">
                    ${itemsByCategory[category].map(item => `
                        <li>
                            <span>${item.name}</span>
                            <span>₱${item.totalPrice.toLocaleString()}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    });
    
    html += `
        <div class="breakdown-total">
            <span>Total Cost:</span>
            <strong>₱${bookingData.totalCost.toLocaleString()}</strong>
        </div>
    `;
    
    breakdownContent.innerHTML = html;
}

// Back to step 1
function backToStep1() {
    document.getElementById('step1').style.display = 'block';
    document.getElementById('step2').style.display = 'none';
}

// Confirm booking
function confirmBooking() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const downPayment = Math.ceil(bookingData.totalCost * 0.3);
    
    // Save booking
    const booking = {
        ...bookingData,
        paymentMethod: paymentMethod,
        downPayment: downPayment,
        bookingDate: new Date().toISOString(),
        status: 'reserved'
    };
    
    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Block the date
    saveReservedDate(bookingData.customerInfo.date);
    
    // Show success message
    showToast(
        `Your reservation has been secured!\n\nEvent Date: ${bookingData.customerInfo.date}\nDown Payment: ₱${downPayment.toLocaleString()}\n\nWe will contact you shortly to confirm payment details.`,
        'success',
        'Booking Confirmed!',
        5000
    );
    
    // Close modal
    closeBookingModal();
    
    // Reset form
    document.getElementById('bookingForm').reset();
    
    // Update date input to block reserved dates
    const eventDateInput = document.getElementById('eventDate');
    if (eventDateInput) {
        blockReservedDates(eventDateInput);
    }
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCustomizeModal();
        closeBookingModal();
        closeConfirmationModal(false);
    }
});

// Export for potential use in other scripts
window.filterPackages = filterPackages;
window.packages = packages;
window.openCustomizeModal = openCustomizeModal;
window.closeCustomizeModal = closeCustomizeModal;
window.toggleMenuItem = toggleMenuItem;
window.resetCustomization = resetCustomization;
window.saveCustomization = saveCustomization;
window.bookCustomizedPackage = bookCustomizedPackage;
window.openBookingForm = openBookingForm;
window.closeBookingModal = closeBookingModal;
window.proceedToPayment = proceedToPayment;
window.backToStep1 = backToStep1;
window.confirmBooking = confirmBooking;
window.showToast = showToast;
window.showConfirmation = showConfirmation;
window.closeConfirmationModal = closeConfirmationModal;

