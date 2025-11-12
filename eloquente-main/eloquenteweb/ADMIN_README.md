# Admin Dashboard Access Guide

## Authentication

The admin dashboard is protected and requires authentication.

### Login Credentials
- **Username:** `Admin`
- **Password:** `admin123`

### Access the Dashboard

1. Navigate to: `auth/login.html`
2. Enter the credentials above
3. You will be redirected to the admin dashboard

### Dashboard Features

The admin dashboard provides comprehensive analytics and insights:

#### Statistics Overview
- **Total Revenue:** Sum of all booking revenues
- **Total Bookings:** Count of all bookings
- **Average Booking Value:** Average amount per booking
- **Active Events:** Number of upcoming events

#### Visualizations

1. **Sales Trend Chart (Last 12 Months)**
   - Line chart showing revenue trends over the past year
   - Helps identify seasonal patterns and growth trends

2. **Booking Trend Chart (Last 12 Months)**
   - Bar chart displaying number of bookings per month
   - Shows booking volume patterns

3. **Monthly Bookings Comparison**
   - Doughnut chart showing distribution of bookings across months
   - Highlights the peak booking month

4. **Customer Budget Range Distribution**
   - Pie chart showing distribution of customer budgets
   - Budget ranges: ₱5K-₱20K, ₱20K-₱50K, ₱50K-₱100K, ₱100K-₱200K, ₱200K+

5. **Budget Range Trends by Year**
   - Stacked bar chart comparing budget ranges across different years
   - Shows how customer spending patterns have changed

6. **Package Performance**
   - Dual-axis bar chart showing:
     - Number of bookings per package
     - Revenue generated per package

#### Recent Bookings Table
- Displays the 10 most recent bookings
- Shows: Date, Customer Name, Package, Number of Guests, Amount, Status

### Session Management

- Sessions expire after 24 hours
- You will be automatically logged out if you try to access the dashboard after session expiration
- Click "Logout" button to manually log out

### Mock Data

The dashboard currently uses generated mock data for demonstration purposes. In a production environment, this would be replaced with real data from your database.

### Technical Details

- **Authentication:** Session-based (stored in sessionStorage)
- **Chart Library:** Chart.js (loaded via CDN)
- **Responsive Design:** Works on desktop, tablet, and mobile devices

### Security Notes

⚠️ **Important:** This is a client-side authentication system for demonstration. For production use, implement:
- Server-side authentication
- Secure session management
- Password hashing
- HTTPS encryption
- CSRF protection

