# RideShare Public Website (`public-web`)

The official customer-facing web application for the **RideShare** community carpooling and intercity rides platform. Built with **React 19**, **TypeScript**, and **Vite**, featuring a responsive dark navy and electric cyan design system, complete backend API integration, and production SEO optimization.

---

## 🌟 Pages & Features

1. **Home (`/` or `/#home`)**
   - **Hero Section:** Value proposition with calls-to-action to find rides or become a driver.
   - **Interactive Ride Finder:** Real-time search by origin, destination, and departure date connecting directly to the backend `/api/rides` active rides catalog.
   - **Live Platform Metrics:** Real-time telemetry ticker connected to `/api/public/stats` displaying active commuters, verified drivers, completed rides, and carbon offset.
   - **How It Works Preview:** 3-step carpooling summary.
   - **Dual Value Pillars:** Transparent comparison for Riders (up to 70% cheaper than taxis) and Drivers (offset 85%+ fuel costs).
   - **Safety First Guarantee:** Verification overview and mobile app download showcase.

2. **How It Works (`/#how-it-works`)**
   - Detailed step-by-step breakdown of both the Passenger and Driver journeys.
   - 4-digit boarding OTP protocol explanation.
   - Mathematical fee transparency: 15% platform commission, ₹20 platform service fee, and cash settlement threshold (₹500).

3. **Become a Driver (`/#become-driver`)**
   - Eligibility criteria: Valid Driving Licence, Vehicle RC, and insurance.
   - **Interactive Driver Earnings Calculator:** Real-time earnings estimator adjusting for daily commuting distance (km), seats offered, and commuting days per week.
   - Secure in-app verification guidance directing applicants to the encrypted mobile app.

4. **About Us (`/#about`)**
   - Our mission to reduce single-occupancy vehicles, gridlock traffic, and metropolitan carbon emissions.
   - The Four Pillars of RideShare: Rigorous Verification, Fair Economics, Environmental Impact, and Verified Community.
   - Operational technology corridors and intercity travel hubs.

5. **Contact Us (`/#contact`)**
   - Validated inquiry submission form communicating directly with `POST /api/public/contact`.
   - Generates a unique, trackable **Support Ticket Reference ID** (`TKT-...`) stored directly in the admin backend.
   - Direct support email, emergency phone hotline, and registered office address dynamically synchronized with platform settings.

6. **Help Center & FAQ (`/#faqs`)**
   - Dynamic FAQ accordion fetching from `GET /api/public/faqs` with categorized filters (*Booking*, *Verification*, *Payments*, *Safety*, *Support*).
   - Real-time keyword search filter.

7. **Legal Drafts (Requiring Legal Review)**
   - Privacy Policy (`/#privacy`)
   - Terms and Conditions of Service (`/#terms`)
   - Cancellation and Refund Policy (`/#cancellation`)
   - Driver Partner Agreement (`/#driver-terms`)

8. **404 Page**
   - Accessible fallback view with return-to-home navigation.

---

## 🔍 SEO & Meta Architecture

- **Semantic HTML5:** Descriptive header hierarchy with a single `<h1>` per view.
- **Search Engine Discovery:** Valid `robots.txt` disallowing private administrative paths and an updated `sitemap.xml` mapping all public pages.
- **Structured Data:** Schema.org JSON-LD structured data for `Organization` and `WebSite` embedded in `index.html`.
- **Social Sharing:** Open Graph and Twitter Card tags with brand images and descriptions.

---

## 🛠️ Development & Production Setup

### Prerequisites
- Node.js 18+ or 20+
- npm 9+
- Running RideShare Spring Boot Backend (default: `http://localhost:8080`)

### Installation & Local Run
```bash
# Navigate to public-web
cd public-web

# Install dependencies
npm install

# Start development server
npm run dev -- --port 5174
```
The application will launch at `http://localhost:5174`.

### Production Build
```bash
npm run build
```
Generates production static distribution bundle in `public-web/dist/`.

---

## 🔐 Environment Variables (`.env`)

Create a `.env` file in `public-web/`:

```env
# URL to the RideShare Spring Boot API Gateway or Backend
VITE_API_BASE_URL=http://localhost:8080/api
```
