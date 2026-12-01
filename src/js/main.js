import { initAuth } from "./auth.js";
import { initDashboard } from "./dashboard.js";
import { initListingPage } from "./listing.js";

if (window.location.pathname === '/' || window.location.pathname === '/index.html') initAuth()
if (window.location.pathname === '/pages/dashboard.html' || window.location.pathname === '/pages/dashboard')
    initDashboard()
if (window.location.pathname.includes('/pages/listing.html')) initListingPage()