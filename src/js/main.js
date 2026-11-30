import { initAuth } from "./auth.js";
import { initDashboard } from "./dashboard.js";

if (window.location.pathname === '/index.html') initAuth()
if (window.location.pathname === '/pages/dashboard.html') initDashboard()