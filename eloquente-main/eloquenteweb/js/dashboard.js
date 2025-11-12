// Check authentication before loading dashboard
if (!isAuthenticated()) {
    window.location.href = '../auth/login.html';
}

// Mock data generator
function generateMockData() {
    const currentYear = new Date().getFullYear();
    const years = [currentYear - 2, currentYear - 1, currentYear];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const packages = ['Essentials', 'Classic', 'Premium', 'Luxury', 'Grand', 'Corporate', 'Wedding', 'Intimate'];
    const budgetRanges = [
        { label: '₱5K - ₱20K', min: 5000, max: 20000 },
        { label: '₱20K - ₱50K', min: 20000, max: 50000 },
        { label: '₱50K - ₱100K', min: 50000, max: 100000 },
        { label: '₱100K - ₱200K', min: 100000, max: 200000 },
        { label: '₱200K+', min: 200000, max: 500000 }
    ];
    
    const bookings = [];
    const names = ['Maria Santos', 'John Dela Cruz', 'Elena Rodriguez', 'Robert Tan', 'Lisa Garcia', 
                   'Michael Villanueva', 'Patricia Cruz', 'David Martinez', 'Anna Lopez', 'James Reyes'];
    
    // Generate bookings for the last 3 years
    years.forEach(year => {
        months.forEach((month, monthIndex) => {
            const bookingsCount = Math.floor(Math.random() * 15) + 5; // 5-20 bookings per month
            
            for (let i = 0; i < bookingsCount; i++) {
                const budgetRange = budgetRanges[Math.floor(Math.random() * budgetRanges.length)];
                const budget = Math.floor(Math.random() * (budgetRange.max - budgetRange.min + 1)) + budgetRange.min;
                const pax = Math.floor(Math.random() * 100) + 10;
                const packageName = packages[Math.floor(Math.random() * packages.length)];
                const customerName = names[Math.floor(Math.random() * names.length)];
                const day = Math.floor(Math.random() * 28) + 1;
                
                bookings.push({
                    id: bookings.length + 1,
                    date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
                    month: month,
                    year: year,
                    customer: customerName,
                    package: packageName,
                    pax: pax,
                    budget: budget,
                    amount: budget,
                    status: ['reserved', 'confirmed', 'completed'][Math.floor(Math.random() * 3)]
                });
            }
        });
    });
    
    return {
        bookings: bookings,
        budgetRanges: budgetRanges,
        packages: packages,
        months: months,
        years: years
    };
}

// Calculate statistics
function calculateStats(data) {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    // Filter current month bookings
    const currentMonthBookings = data.bookings.filter(b => {
        const bookingDate = new Date(b.date);
        return bookingDate.getMonth() === currentMonth && bookingDate.getFullYear() === currentYear;
    });
    
    // Filter last month bookings
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const lastMonthBookings = data.bookings.filter(b => {
        const bookingDate = new Date(b.date);
        return bookingDate.getMonth() === lastMonth && bookingDate.getFullYear() === lastMonthYear;
    });
    
    // Calculate totals
    const totalRevenue = data.bookings.reduce((sum, b) => sum + b.amount, 0);
    const currentMonthRevenue = currentMonthBookings.reduce((sum, b) => sum + b.amount, 0);
    const lastMonthRevenue = lastMonthBookings.reduce((sum, b) => sum + b.amount, 0);
    
    const totalBookings = data.bookings.length;
    const currentMonthCount = currentMonthBookings.length;
    const lastMonthCount = lastMonthBookings.length;
    
    const avgBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;
    const currentMonthAvg = currentMonthBookings.length > 0 ? currentMonthRevenue / currentMonthBookings.length : 0;
    const lastMonthAvg = lastMonthBookings.length > 0 ? lastMonthRevenue / lastMonthBookings.length : 0;
    
    // Calculate changes
    const revenueChange = lastMonthRevenue > 0 ? ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1) : 0;
    const bookingsChange = currentMonthCount - lastMonthCount;
    const avgValueChange = lastMonthAvg > 0 ? ((currentMonthAvg - lastMonthAvg) / lastMonthAvg * 100).toFixed(1) : 0;
    
    // Active events (upcoming)
    const today = new Date();
    const activeEvents = data.bookings.filter(b => {
        const bookingDate = new Date(b.date);
        return bookingDate >= today && b.status !== 'completed';
    }).length;
    
    return {
        totalRevenue,
        totalBookings,
        avgBookingValue,
        activeEvents,
        revenueChange,
        bookingsChange,
        avgValueChange
    };
}

// Initialize dashboard
let mockData;
let stats;

document.addEventListener('DOMContentLoaded', () => {
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded. Please check the CDN link.');
        document.body.innerHTML = '<div style="padding: 2rem; text-align: center;"><h1>Error: Chart.js library not loaded</h1><p>Please check your internet connection and refresh the page.</p></div>';
        return;
    }
    
    // Generate mock data
    mockData = generateMockData();
    stats = calculateStats(mockData);
    
    // Update statistics cards
    updateStatsCards();
    
    // Initialize charts
    initializeCharts();
    
    // Initialize predictive analytics charts
    initializePredictiveCharts();
    
    // Populate recent bookings table
    populateRecentBookings();
});

function updateStatsCards() {
    document.getElementById('totalRevenue').textContent = `₱${stats.totalRevenue.toLocaleString()}`;
    document.getElementById('totalBookings').textContent = stats.totalBookings.toLocaleString();
    document.getElementById('avgBookingValue').textContent = `₱${Math.round(stats.avgBookingValue).toLocaleString()}`;
    document.getElementById('activeEvents').textContent = stats.activeEvents;
    
    const revenueChangeEl = document.getElementById('revenueChange');
    revenueChangeEl.textContent = `${stats.revenueChange >= 0 ? '+' : ''}${stats.revenueChange}% from last month`;
    revenueChangeEl.style.color = stats.revenueChange >= 0 ? '#27ae60' : '#e74c3c';
    
    const bookingsChangeEl = document.getElementById('bookingsChange');
    bookingsChangeEl.textContent = `${stats.bookingsChange >= 0 ? '+' : ''}${stats.bookingsChange} from last month`;
    bookingsChangeEl.style.color = stats.bookingsChange >= 0 ? '#27ae60' : '#e74c3c';
    
    const avgValueChangeEl = document.getElementById('avgValueChange');
    avgValueChangeEl.textContent = `${stats.avgValueChange >= 0 ? '+' : ''}${stats.avgValueChange}% from last month`;
    avgValueChangeEl.style.color = stats.avgValueChange >= 0 ? '#27ae60' : '#e74c3c';
}

function initializeCharts() {
    // Sales Trend Chart (Last 12 months)
    createSalesTrendChart();
    
    // Booking Trend Chart
    createBookingTrendChart();
    
    // Monthly Bookings Chart
    createMonthlyBookingsChart();
    
    // Budget Range Distribution
    createBudgetRangeChart();
    
    // Yearly Budget Range Chart
    createYearlyBudgetChart();
    
    // Package Performance Chart
    createPackagePerformanceChart();
}

function createSalesTrendChart() {
    const ctx = document.getElementById('salesTrendChart').getContext('2d');
    const last12Months = getLast12Months();
    const monthlyRevenue = last12Months.map(month => {
        return mockData.bookings
            .filter(b => {
                const bookingDate = new Date(b.date);
                return bookingDate.getMonth() === month.month && 
                       bookingDate.getFullYear() === month.year;
            })
            .reduce((sum, b) => sum + b.amount, 0);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: last12Months.map(m => m.label),
            datasets: [{
                label: 'Revenue (₱)',
                data: monthlyRevenue,
                borderColor: '#8B1A1A',
                backgroundColor: 'rgba(139, 26, 26, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function createBookingTrendChart() {
    const ctx = document.getElementById('bookingTrendChart').getContext('2d');
    const last12Months = getLast12Months();
    const monthlyBookings = last12Months.map(month => {
        return mockData.bookings.filter(b => {
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === month.month && 
                   bookingDate.getFullYear() === month.year;
        }).length;
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: last12Months.map(m => m.label),
            datasets: [{
                label: 'Number of Bookings',
                data: monthlyBookings,
                backgroundColor: '#F39C12',
                borderColor: '#e67e22',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function createMonthlyBookingsChart() {
    const ctx = document.getElementById('monthlyBookingsChart').getContext('2d');
    const currentYear = new Date().getFullYear();
    const monthlyData = mockData.months.map((month, index) => {
        return mockData.bookings.filter(b => {
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === index && bookingDate.getFullYear() === currentYear;
        }).length;
    });
    
    // Find month with most bookings
    const maxBookings = Math.max(...monthlyData);
    const maxMonthIndex = monthlyData.indexOf(maxBookings);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: mockData.months,
            datasets: [{
                data: monthlyData,
                backgroundColor: [
                    '#8B1A1A', '#F39C12', '#27ae60', '#3498db', '#9b59b6',
                    '#e74c3c', '#1abc9c', '#f1c40f', '#e67e22', '#95a5a6',
                    '#34495e', '#16a085'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right'
                },
                title: {
                    display: true,
                    text: `Peak Month: ${mockData.months[maxMonthIndex]} (${maxBookings} bookings)`,
                    position: 'bottom'
                }
            }
        }
    });
}

function createBudgetRangeChart() {
    const ctx = document.getElementById('budgetRangeChart').getContext('2d');
    const budgetCounts = mockData.budgetRanges.map(range => {
        return mockData.bookings.filter(b => b.budget >= range.min && b.budget < range.max).length;
    });
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: mockData.budgetRanges.map(r => r.label),
            datasets: [{
                data: budgetCounts,
                backgroundColor: [
                    '#8B1A1A',
                    '#F39C12',
                    '#27ae60',
                    '#3498db',
                    '#9b59b6'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right'
                }
            }
        }
    });
}

function createYearlyBudgetChart() {
    const ctx = document.getElementById('yearlyBudgetChart').getContext('2d');
    const yearlyData = mockData.years.map(year => {
        return mockData.budgetRanges.map(range => {
            return mockData.bookings.filter(b => {
                const bookingDate = new Date(b.date);
                return bookingDate.getFullYear() === year && 
                       b.budget >= range.min && b.budget < range.max;
            }).length;
        });
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: mockData.budgetRanges.map(r => r.label),
            datasets: mockData.years.map((year, index) => ({
                label: year.toString(),
                data: yearlyData[index],
                backgroundColor: index === 0 ? '#8B1A1A' : index === 1 ? '#F39C12' : '#27ae60'
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    stacked: false
                },
                y: {
                    beginAtZero: true,
                    stacked: false
                }
            }
        }
    });
}

function createPackagePerformanceChart() {
    const ctx = document.getElementById('packagePerformanceChart').getContext('2d');
    const packageData = mockData.packages.map(pkg => {
        const pkgBookings = mockData.bookings.filter(b => b.package === pkg);
        return {
            count: pkgBookings.length,
            revenue: pkgBookings.reduce((sum, b) => sum + b.amount, 0)
        };
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: mockData.packages,
            datasets: [
                {
                    label: 'Number of Bookings',
                    data: packageData.map(d => d.count),
                    backgroundColor: '#8B1A1A',
                    yAxisID: 'y'
                },
                {
                    label: 'Revenue (₱)',
                    data: packageData.map(d => d.revenue),
                    backgroundColor: '#F39C12',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    beginAtZero: true
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

function getLast12Months() {
    const months = [];
    const today = new Date();
    
    for (let i = 11; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        months.push({
            month: date.getMonth(),
            year: date.getFullYear(),
            label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        });
    }
    
    return months;
}

function populateRecentBookings() {
    const tbody = document.getElementById('recentBookingsTable');
    const recentBookings = mockData.bookings
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 10);
    
    tbody.innerHTML = recentBookings.map(booking => {
        const date = new Date(booking.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        const statusClass = booking.status === 'completed' ? 'success' : 
                           booking.status === 'confirmed' ? 'completed' : 'pending';
        const statusText = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);
        
        return `
            <tr>
                <td>${formattedDate}</td>
                <td>${booking.customer}</td>
                <td>${booking.package}</td>
                <td>${booking.pax}</td>
                <td>₱${booking.amount.toLocaleString()}</td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
            </tr>
        `;
    }).join('');
}

// ==================== PREDICTIVE ANALYTICS FUNCTIONS ====================

// Get season from month (0-11)
function getSeason(month) {
    if (month >= 2 && month <= 4) return 'Spring'; // Mar, Apr, May
    if (month >= 5 && month <= 7) return 'Summer'; // Jun, Jul, Aug
    if (month >= 8 && month <= 10) return 'Fall'; // Sep, Oct, Nov
    return 'Winter'; // Dec, Jan, Feb
}

// Enhanced mock data with seasonal patterns and dish selections
function enhanceMockDataWithSeasonalPatterns() {
    const dishes = {
        'Spring': ['Roasted Chicken', 'Garden Salad', 'Fresh Fruit Juice', 'Leche Flan'],
        'Summer': ['Grilled Fish', 'Caesar Salad', 'Iced Tea', 'Halo-Halo', 'Buko Pandan'],
        'Fall': ['Beef Steak', 'Beef Soup (Bulalo)', 'Roasted Potatoes', 'Coffee'],
        'Winter': ['Beef Caldereta', 'Sinigang na Baboy', 'Cream of Mushroom', 'Hot Tea', 'Mango Float']
    };
    
    const seasonalPackagePreferences = {
        'Spring': { 'Wedding': 0.3, 'Corporate': 0.2, 'Premium': 0.25, 'Classic': 0.15, 'Luxury': 0.1 },
        'Summer': { 'Wedding': 0.35, 'Intimate': 0.2, 'Premium': 0.2, 'Grand': 0.15, 'Essentials': 0.1 },
        'Fall': { 'Corporate': 0.3, 'Premium': 0.25, 'Classic': 0.2, 'Luxury': 0.15, 'Wedding': 0.1 },
        'Winter': { 'Luxury': 0.3, 'Grand': 0.25, 'Wedding': 0.2, 'Premium': 0.15, 'Corporate': 0.1 }
    };
    
    // Add seasonal patterns to bookings
    mockData.bookings.forEach(booking => {
        const bookingDate = new Date(booking.date);
        const month = bookingDate.getMonth();
        const season = getSeason(month);
        
        // Assign dishes based on season
        booking.season = season;
        booking.selectedDishes = dishes[season].slice(0, Math.floor(Math.random() * 3) + 2);
        
        // Adjust package selection based on seasonal preferences
        const seasonPrefs = seasonalPackagePreferences[season];
        const rand = Math.random();
        let cumulative = 0;
        for (const [pkg, prob] of Object.entries(seasonPrefs)) {
            cumulative += prob;
            if (rand <= cumulative) {
                booking.package = pkg;
                break;
            }
        }
    });
    
    return { dishes, seasonalPackagePreferences };
}

// Simple moving average forecast
function movingAverageForecast(data, periods = 3) {
    const forecast = [];
    for (let i = 0; i < data.length; i++) {
        const start = Math.max(0, i - periods + 1);
        const slice = data.slice(start, i + 1);
        const avg = slice.reduce((sum, val) => sum + val, 0) / slice.length;
        forecast.push(avg);
    }
    return forecast;
}

// Seasonal forecast based on historical patterns
function seasonalForecast(historicalData, forecastMonths = 12) {
    const currentDate = new Date();
    const forecast = [];
    
    // Calculate seasonal averages
    const seasonalAverages = {
        'Spring': [],
        'Summer': [],
        'Fall': [],
        'Winter': []
    };
    
    historicalData.forEach((value, index) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - (historicalData.length - index - 1), 1);
        const season = getSeason(date.getMonth());
        seasonalAverages[season].push(value);
    });
    
    // Calculate average for each season
    const seasonAvgs = {};
    Object.keys(seasonalAverages).forEach(season => {
        if (seasonalAverages[season].length > 0) {
            seasonAvgs[season] = seasonalAverages[season].reduce((a, b) => a + b, 0) / seasonalAverages[season].length;
        } else {
            seasonAvgs[season] = 0;
        }
    });
    
    // Generate forecast
    for (let i = 0; i < forecastMonths; i++) {
        const forecastDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + i + 1, 1);
        const season = getSeason(forecastDate.getMonth());
        const baseValue = seasonAvgs[season] || 0;
        
        // Add some trend (slight growth)
        const trend = 1 + (i * 0.02); // 2% growth per month
        forecast.push(Math.max(0, baseValue * trend));
    }
    
    return forecast;
}

// Initialize predictive charts
function initializePredictiveCharts() {
    // Enhance data with seasonal patterns
    enhanceMockDataWithSeasonalPatterns();
    
    // Create all predictive charts
    createSeasonalPackageForecastChart();
    createPackageForecastChart();
    createSeasonalDishForecastChart();
    createMonthlyForecastChart();
    createPeakSeasonChart();
    createEventTypeForecastChart();
}

// Seasonal Package Forecast Chart
function createSeasonalPackageForecastChart() {
    const ctx = document.getElementById('seasonalPackageForecastChart').getContext('2d');
    const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
    const packageData = {};
    
    mockData.packages.forEach(pkg => {
        packageData[pkg] = seasons.map(season => {
            return mockData.bookings.filter(b => 
                b.season === season && b.package === pkg
            ).length;
        });
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: seasons,
            datasets: mockData.packages.map((pkg, index) => ({
                label: pkg,
                data: packageData[pkg],
                backgroundColor: [
                    '#8B1A1A', '#F39C12', '#27ae60', '#3498db', 
                    '#9b59b6', '#e74c3c', '#1abc9c', '#f1c40f'
                ][index % 8]
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    stacked: false
                },
                y: {
                    beginAtZero: true,
                    stacked: false
                }
            }
        }
    });
}

// Package Forecast Chart (Next 6 Months)
function createPackageForecastChart() {
    const ctx = document.getElementById('packageForecastChart').getContext('2d');
    const last6Months = getLastNMonths(6);
    const next6Months = getNextNMonths(6);
    
    // Historical data
    const historicalData = last6Months.map(month => {
        return mockData.bookings.filter(b => {
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === month.month && 
                   bookingDate.getFullYear() === month.year;
        }).length;
    });
    
    // Forecast data
    const forecastData = seasonalForecast(historicalData, 6);
    
    // Package-specific forecasts
    const packageForecasts = {};
    mockData.packages.forEach(pkg => {
        const pkgHistorical = last6Months.map(month => {
            return mockData.bookings.filter(b => {
                const bookingDate = new Date(b.date);
                return bookingDate.getMonth() === month.month && 
                       bookingDate.getFullYear() === month.year &&
                       b.package === pkg;
            }).length;
        });
        packageForecasts[pkg] = seasonalForecast(pkgHistorical, 6);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: [...last6Months.map(m => m.label), ...next6Months.map(m => m.label)],
            datasets: [
                ...mockData.packages.map((pkg, index) => ({
                    label: pkg + ' (Forecast)',
                    data: [...Array(6).fill(null), ...packageForecasts[pkg]],
                    borderColor: [
                        '#8B1A1A', '#F39C12', '#27ae60', '#3498db', 
                        '#9b59b6', '#e74c3c', '#1abc9c', '#f1c40f'
                    ][index % 8],
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: false
                })),
                {
                    label: 'Total (Historical)',
                    data: [...historicalData, ...Array(6).fill(null)],
                    borderColor: '#333',
                    borderWidth: 3,
                    fill: false
                },
                {
                    label: 'Total (Forecast)',
                    data: [...Array(6).fill(null), ...forecastData],
                    borderColor: '#e74c3c',
                    borderWidth: 3,
                    borderDash: [10, 5],
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Seasonal Dish Forecast Chart
function createSeasonalDishForecastChart() {
    const ctx = document.getElementById('seasonalDishForecastChart').getContext('2d');
    const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
    const allDishes = [...new Set(mockData.bookings.flatMap(b => b.selectedDishes || []))];
    
    const dishData = {};
    allDishes.forEach(dish => {
        dishData[dish] = seasons.map(season => {
            return mockData.bookings.filter(b => 
                b.season === season && (b.selectedDishes || []).includes(dish)
            ).length;
        });
    });
    
    // Get top 8 dishes
    const topDishes = allDishes
        .map(dish => ({
            name: dish,
            total: dishData[dish].reduce((a, b) => a + b, 0)
        }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 8)
        .map(d => d.name);
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: seasons,
            datasets: topDishes.map((dish, index) => ({
                label: dish,
                data: dishData[dish],
                borderColor: [
                    '#8B1A1A', '#F39C12', '#27ae60', '#3498db', 
                    '#9b59b6', '#e74c3c', '#1abc9c', '#f1c40f'
                ][index % 8],
                backgroundColor: [
                    'rgba(139, 26, 26, 0.2)', 'rgba(243, 156, 18, 0.2)', 
                    'rgba(39, 174, 96, 0.2)', 'rgba(52, 152, 219, 0.2)',
                    'rgba(155, 89, 182, 0.2)', 'rgba(231, 76, 60, 0.2)',
                    'rgba(26, 188, 156, 0.2)', 'rgba(241, 196, 15, 0.2)'
                ][index % 8],
                borderWidth: 2
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                r: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Monthly Forecast Chart
function createMonthlyForecastChart() {
    const ctx = document.getElementById('monthlyForecastChart').getContext('2d');
    const last12Months = getLast12Months();
    const next12Months = getNextNMonths(12);
    
    // Historical bookings
    const historicalBookings = last12Months.map(month => {
        return mockData.bookings.filter(b => {
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === month.month && 
                   bookingDate.getFullYear() === month.year;
        }).length;
    });
    
    // Historical revenue
    const historicalRevenue = last12Months.map(month => {
        return mockData.bookings
            .filter(b => {
                const bookingDate = new Date(b.date);
                return bookingDate.getMonth() === month.month && 
                       bookingDate.getFullYear() === month.year;
            })
            .reduce((sum, b) => sum + b.amount, 0);
    });
    
    // Forecast bookings
    const forecastBookings = seasonalForecast(historicalBookings, 12);
    
    // Forecast revenue
    const forecastRevenue = seasonalForecast(historicalRevenue, 12);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: [...last12Months.map(m => m.label), ...next12Months.map(m => m.label)],
            datasets: [
                {
                    label: 'Bookings (Historical)',
                    data: [...historicalBookings, ...Array(12).fill(null)],
                    borderColor: '#8B1A1A',
                    backgroundColor: 'rgba(139, 26, 26, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    yAxisID: 'y'
                },
                {
                    label: 'Bookings (Forecast)',
                    data: [...Array(12).fill(null), ...forecastBookings],
                    borderColor: '#8B1A1A',
                    backgroundColor: 'rgba(139, 26, 26, 0.1)',
                    borderWidth: 3,
                    borderDash: [10, 5],
                    fill: false,
                    yAxisID: 'y'
                },
                {
                    label: 'Revenue (Historical)',
                    data: [...historicalRevenue, ...Array(12).fill(null)],
                    borderColor: '#F39C12',
                    backgroundColor: 'rgba(243, 156, 18, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    yAxisID: 'y1'
                },
                {
                    label: 'Revenue (Forecast)',
                    data: [...Array(12).fill(null), ...forecastRevenue],
                    borderColor: '#F39C12',
                    backgroundColor: 'rgba(243, 156, 18, 0.1)',
                    borderWidth: 3,
                    borderDash: [10, 5],
                    fill: false,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Bookings'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Revenue (₱)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Peak Season Chart
function createPeakSeasonChart() {
    const ctx = document.getElementById('peakSeasonChart').getContext('2d');
    const months = mockData.months;
    const currentYear = new Date().getFullYear();
    
    // Historical monthly bookings
    const monthlyBookings = months.map((month, index) => {
        return mockData.bookings.filter(b => {
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === index;
        }).length;
    });
    
    // Calculate average and identify peaks
    const avg = monthlyBookings.reduce((a, b) => a + b, 0) / monthlyBookings.length;
    const peaks = monthlyBookings.map((count, index) => ({
        month: months[index],
        count: count,
        isPeak: count > avg * 1.2
    }));
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Historical Bookings',
                    data: monthlyBookings,
                    backgroundColor: monthlyBookings.map((count, index) => 
                        count > avg * 1.2 ? '#F39C12' : '#8B1A1A'
                    ),
                    borderColor: monthlyBookings.map((count, index) => 
                        count > avg * 1.2 ? '#e67e22' : '#6B1010'
                    ),
                    borderWidth: 2
                },
                {
                    label: 'Average',
                    data: Array(12).fill(avg),
                    borderColor: '#27ae60',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    type: 'line',
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Event Type Forecast Chart
function createEventTypeForecastChart() {
    const ctx = document.getElementById('eventTypeForecastChart').getContext('2d');
    const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
    const eventTypes = ['Wedding', 'Corporate', 'Private Party', 'Birthday', 'Anniversary'];
    
    // Map packages to event types
    const packageToEventType = {
        'Wedding': 'Wedding',
        'Corporate': 'Corporate',
        'Intimate': 'Private Party',
        'Essentials': 'Birthday',
        'Classic': 'Private Party',
        'Premium': 'Corporate',
        'Luxury': 'Anniversary',
        'Grand': 'Wedding'
    };
    
    const eventData = {};
    eventTypes.forEach(eventType => {
        eventData[eventType] = seasons.map(season => {
            return mockData.bookings.filter(b => {
                const mappedType = packageToEventType[b.package] || 'Private Party';
                return b.season === season && mappedType === eventType;
            }).length;
        });
    });
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: seasons,
            datasets: eventTypes.map((eventType, index) => ({
                label: eventType,
                data: eventData[eventType],
                backgroundColor: [
                    '#8B1A1A', '#F39C12', '#27ae60', '#3498db', '#9b59b6'
                ][index % 5]
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    stacked: false
                },
                y: {
                    beginAtZero: true,
                    stacked: false
                }
            }
        }
    });
}

// Helper function to get next N months
function getNextNMonths(n) {
    const months = [];
    const today = new Date();
    
    for (let i = 1; i <= n; i++) {
        const date = new Date(today.getFullYear(), today.getMonth() + i, 1);
        months.push({
            month: date.getMonth(),
            year: date.getFullYear(),
            label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        });
    }
    
    return months;
}

// Helper function to get last N months
function getLastNMonths(n) {
    const months = [];
    const today = new Date();
    
    for (let i = n - 1; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        months.push({
            month: date.getMonth(),
            year: date.getFullYear(),
            label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        });
    }
    
    return months;
}

