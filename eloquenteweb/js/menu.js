// Menu Data (aligned with booking customization; includes images and descriptions)
const menuItems = {
    mainDishes: [
        { id: 'm1', name: 'Roasted Chicken', basePrice: 2500, category: 'mainDishes', image: 'https://hips.hearstapps.com/hmg-prod/images/roast-chicken-recipe-2-66b231ac9a8fb.jpg?crop=0.6666666666666667xw:1xh;center,top&resize=1200:*', desc: 'Herb-marinated whole chicken roasted to juicy perfection.', best: true },
        { id: 'm2', name: 'Beef Steak', basePrice: 3500, category: 'mainDishes', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1400&auto=format&fit=crop', desc: 'Seared tender beef with a peppercorn gravy.' },
        { id: 'm3', name: 'Pork Belly (Lechon Kawali)', basePrice: 3000, category: 'mainDishes', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop', desc: 'Crispy pork belly with crackling skin and savory dip.' },
        { id: 'm4', name: 'Grilled Fish', basePrice: 2000, category: 'mainDishes', image: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?q=80&w=1400&auto=format&fit=crop', desc: 'Citrus-herb grilled seasonal fish fillet.' },
        { id: 'm5', name: 'Beef Caldereta', basePrice: 3200, category: 'mainDishes', image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1400&auto=format&fit=crop', desc: 'Classic Filipino tomato-braised beef stew.' },
        { id: 'm6', name: 'Chicken Adobo', basePrice: 2200, category: 'mainDishes', image: 'https://www.seriouseats.com/thmb/uc8nb040OwgXekR9obuhEqm8WoI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__serious_eats__seriouseats.com__2019__10__20191023-chicken-adobo-vicky-wasik-19-12ce105a2e1a44dfb1e2673775118064.jpg', desc: 'Vinegar-soy braised chicken, a timeless favorite.' }
    ],
    sideDishes: [
        { id: 's2', name: 'Garlic Rice', basePrice: 1000, category: 'sideDishes', image: 'https://maeservesyoufood.com/wp-content/uploads/2023/04/sinangag-recipe.jpeg', desc: 'Fluffy rice sautéed with aromatic garlic.', best: true },
        { id: 's4', name: 'Vegetable Medley', basePrice: 1500, category: 'sideDishes', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1400&auto=format&fit=crop', desc: 'Seasonal vegetables tossed in olive oil and herbs.' },
        { id: 's7', name: 'Roasted Potatoes', basePrice: 1800, category: 'sideDishes', image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=1400&auto=format&fit=crop', desc: 'Crispy-on-the-outside, fluffy-on-the-inside potatoes.' },
        { id: 's8', name: 'Mashed Potatoes', basePrice: 2000, category: 'sideDishes', image: 'https://sugarspunrun.com/wp-content/uploads/2024/11/Garlic-Mashed-Potatoes-1-of-1-2.jpg', desc: 'Creamy butter mashed potatoes.' }
    ],
    soups: [
        { id: 'so2', name: 'Beef Soup (Bulalo)', basePrice: 3000, category: 'soups', image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1400&auto=format&fit=crop', desc: 'Rich marrow beef soup with corn and greens.', best: true },
        { id: 'so3', name: 'Sinigang na Baboy', basePrice: 2500, category: 'soups', image: 'https://images.yummy.ph/yummy/uploads/2019/03/sinigangbaboysamiso-recipe-1.jpg', desc: 'Tamarind-based sour pork soup, Filipino classic.' },
        { id: 'so6', name: 'Cream of Mushroom', basePrice: 2400, category: 'soups', image: 'https://www.allrecipes.com/thmb/PKh_MtthZMtG1flNmud0MNgRK7w=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/13096-Cream-of-Mushroom-Soup-ddmfs-4x3-293-b505e37374d74e81807e8a93bcdd7bab.jpg', desc: 'Silky mushroom soup finished with cream.' }
    ],
    salads: [
        { id: 'sa2', name: 'Caesar Salad', basePrice: 2000, category: 'salads', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1400&auto=format&fit=crop', desc: 'Romaine, parmesan, croutons, and creamy dressing.', best: true },
        { id: 'sa1', name: 'Garden Salad', basePrice: 1500, category: 'salads', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1400&auto=format&fit=crop', desc: 'Crisp greens, tomatoes, cucumbers, and vinaigrette.' },
        { id: 'sa6', name: 'Macaroni Salad', basePrice: 1600, category: 'salads', image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=1400&auto=format&fit=crop', desc: 'Creamy macaroni with veggies and sweet notes.' }
    ],
    desserts: [
        { id: 'd1', name: 'Leche Flan', basePrice: 1500, category: 'desserts', image: 'https://bitesbybianca.com/wp-content/uploads/2024/12/filipino-leche-flan-cover-1.jpg', desc: 'Silky caramel custard, a Filipino favorite.', best: true },
        { id: 'd3', name: 'Buko Pandan', basePrice: 1600, category: 'desserts', image: 'https://www.nestlegoodnes.com/ph/sites/default/files/styles/1_1_768px_width/public/srh_recipes/fc07ea461d2a4be359561caed6ca34e2.jpg.webp?itok=1oNqu5Ly', desc: 'Young coconut, pandan jelly, and cream.' },
        { id: 'd6', name: 'Cake Slice', basePrice: 2000, category: 'desserts', image: 'https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?q=80&w=1400&auto=format&fit=crop', desc: 'Moist cake slices in assorted flavors.' }
    ],
    beverages: [
        { id: 'b1', name: 'Iced Tea', basePrice: 800, category: 'beverages', image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=1400&auto=format&fit=crop', desc: 'Refreshing house-brewed iced tea.', best: true },
        { id: 'b2', name: 'Fresh Fruit Juice', basePrice: 1200, category: 'beverages', image: 'https://www.freshfarms.com/wp-content/uploads/2024/04/Best-Healthy-Juices-to-Boost-Strength-and-Nutrition.png', desc: 'Seasonal fruits, freshly squeezed.' },
        { id: 'b7', name: 'Lemonade', basePrice: 1100, category: 'beverages', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1400&auto=format&fit=crop', desc: 'Zesty and sweet homemade lemonade.' }
    ],
    appetizers: [
        { id: 'a1', name: 'Spring Rolls (Lumpia)', basePrice: 1200, category: 'appetizers', image: 'https://img.buzzfeed.com/thumbnailer-prod-us-east-1/video-api/assets/153946.jpg?resize=1200:*', desc: 'Crispy spring rolls with sweet chili sauce.', best: true },
        { id: 'a2', name: 'Chicken Wings', basePrice: 2000, category: 'appetizers', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop', desc: 'Glazed wings with your choice of sauce.' },
        { id: 'a6', name: 'Fried Calamari', basePrice: 2300, category: 'appetizers', image: 'https://www.willcookforsmiles.com/wp-content/uploads/2021/07/Calamari-5.jpg', desc: 'Golden fried squid rings with aioli.' }
    ]
};

const categoryTitles = {
    mainDishes: 'Main Dishes',
    sideDishes: 'Side Dishes',
    soups: 'Soups',
    salads: 'Salads',
    desserts: 'Desserts',
    beverages: 'Beverages',
    appetizers: 'Appetizers'
};

function getAllItems() {
    return Object.values(menuItems).flat();
}

function renderBestSellers() {
    const container = document.getElementById('bestSellersGrid');
    const bestByCategory = [];
    Object.keys(menuItems).forEach(cat => {
        const best = menuItems[cat].find(i => i.best) || menuItems[cat][0];
        if (best) {
            bestByCategory.push({ ...best, categoryTitle: categoryTitles[cat] });
        }
    });
    container.innerHTML = bestByCategory.map(item => bestCard(item)).join('');
}

function bestCard(item) {
    return `
        <article class="best-card">
            <img class="best-image" src="${item.image}" alt="${item.name}">
            <div class="best-body">
                <div class="best-title">
                    <span>${item.name}</span>
                    <span class="best-badge">Best Seller</span>
                </div>
                <div class="dish-meta">
                    <span class="dish-category">${categoryTitles[item.category]}</span>
                    <span>from ₱${item.basePrice.toLocaleString()}</span>
                </div>
                <p class="best-desc">${item.desc}</p>
            </div>
        </article>
    `;
}

function dishCard(item) {
    return `
        <article class="dish-card" data-category="${item.category}">
            <img class="dish-image" src="${item.image}" alt="${item.name}">
            <div class="dish-body">
                <div class="dish-name">${item.name}</div>
                <div class="dish-meta">
                    <span class="dish-category">${categoryTitles[item.category]}</span>
                    <span>from ₱${item.basePrice.toLocaleString()}</span>
                </div>
                <p class="dish-desc">${item.desc}</p>
            </div>
        </article>
    `;
}

function renderMenu(filter = 'all') {
    const grid = document.getElementById('menuGrid');
    const items = filter === 'all'
        ? getAllItems()
        : menuItems[filter] || [];
    grid.innerHTML = items.map(dishCard).join('');
}

function setupMenuTabs() {
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderMenu(filter);
        });
    });
}

// Expose for inline script in menu.html
window.renderBestSellers = renderBestSellers;
window.renderMenu = renderMenu;
window.setupMenuTabs = setupMenuTabs;

