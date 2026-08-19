/* ==========================================================================
   TS SOFTWARE SOLUTIONS - GLOBAL API CONFIGURATION
   ========================================================================== */
(function () {
    if (window.API_BASE_URL) {
        return;
    }

    if (window.ENV_API_URL) {
        window.API_BASE_URL = window.ENV_API_URL;
        return;
    }

    const hostname = window.location.hostname;

    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        window.API_BASE_URL = 'http://127.0.0.1:8000/api';
    } else {
        // Production deployment (e.g. Netlify)
        // Can use relative '/api' via Netlify _redirects or explicit PRODUCTION_API_URL
        window.API_BASE_URL = window.PRODUCTION_API_URL || '/api';
    }
})();
