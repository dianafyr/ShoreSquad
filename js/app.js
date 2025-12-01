/**
 * ShoreSquad - Interactive JavaScript Features
 * Performance-optimized with event delegation, lazy loading, and modern patterns
 */

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for optimizing performance on frequent events
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function for limiting function execution frequency
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Fetch JSON from URL with error handling
 * @param {string} url - URL to fetch from
 * @returns {Promise} JSON response
 */
async function fetchJSON(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
}

// ============================================
// NAVIGATION & MENU HANDLING
// ============================================

class MobileMenu {
    constructor() {
        this.menuBtn = document.querySelector('.mobile-menu-toggle');
        this.menu = document.querySelector('#navbar-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        if (!this.menuBtn) return;
        
        // Event delegation for menu toggle
        this.menuBtn.addEventListener('click', () => this.toggleMenu());
        
        // Close menu when a link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.menu.classList.toggle('active');
        const isExpanded = this.menu.classList.contains('active');
        this.menuBtn.setAttribute('aria-expanded', isExpanded);
    }

    closeMenu() {
        this.menu.classList.remove('active');
        this.menuBtn.setAttribute('aria-expanded', false);
    }
}

// ============================================
// SMOOTH SCROLLING & ANALYTICS
// ============================================

class SmoothScroller {
    constructor() {
        this.setupScrollTracking();
    }

    setupScrollTracking() {
        // Scroll tracking with throttle for performance
        const scrollHandler = throttle(() => this.onScroll(), 300);
        window.addEventListener('scroll', scrollHandler);
    }

    onScroll() {
        // Track which section is in viewport
        const sections = document.querySelectorAll('section[id]');
        const windowCenter = window.innerHeight / 2;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= windowCenter && rect.bottom >= windowCenter) {
                // Update active state (can be extended for analytics)
                this.updateActiveSection(section.id);
            }
        });
    }

    updateActiveSection(sectionId) {
        // Update navigation highlight
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }
}

// ============================================
// MAP WIDGET & LAZY LOADING
// ============================================

class MapWidget {
    constructor() {
        this.mapWidget = document.querySelector('#map-widget');
        this.isLoaded = false;
        this.initIntersectionObserver();
    }

    initIntersectionObserver() {
        // Use Intersection Observer for lazy loading performance
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isLoaded) {
                    this.loadMap();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (this.mapWidget) {
            observer.observe(this.mapWidget);
        }
    }

    loadMap() {
        if (!this.mapWidget) return;
        
        this.isLoaded = true;
        
        // Simulate map loading with delay
        setTimeout(() => {
            this.renderMap();
        }, 500);
    }

    renderMap() {
        // Placeholder map implementation
        const mapContent = document.querySelector('.map-placeholder');
        if (!mapContent) return;

        mapContent.innerHTML = `
            <div style="padding: 40px; color: #333; text-align: center;">
                <h3 style="margin-bottom: 20px; font-size: 1.5rem;">🗺️ Beach Cleanup Locations</h3>
                <p>Interact with the map to find cleanup events near you</p>
                <div style="margin-top: 20px; color: #0A7FB5; font-weight: bold;">
                    📍 Sample Events Loaded
                </div>
                <div style="margin-top: 10px; font-size: 0.9rem; color: #666;">
                    This is a placeholder. Connect to a real mapping API (Google Maps, Leaflet, etc.) for production.
                </div>
            </div>
        `;
    }
}

// ============================================
// FILTER & SEARCH FUNCTIONALITY
// ============================================

class FilterManager {
    constructor() {
        this.filters = {};
        this.activeFilters = new Set();
        this.initFilters();
    }

    initFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        // Event delegation for filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.toggleFilter(e.target));
        });
    }

    toggleFilter(btn) {
        const filterKey = btn.textContent.trim();
        
        if (this.activeFilters.has(filterKey)) {
            this.activeFilters.delete(filterKey);
            btn.style.backgroundColor = '';
        } else {
            this.activeFilters.add(filterKey);
            btn.style.backgroundColor = '#1E9FD8';
            btn.style.color = 'white';
        }

        this.applyFilters();
    }

    applyFilters() {
        // Log active filters (extend with actual filtering logic)
        console.log('Active filters:', Array.from(this.activeFilters));
        // Analytics: track filter usage
        this.trackEvent('filter_applied', {
            filters: Array.from(this.activeFilters)
        });
    }

    trackEvent(eventName, eventData) {
        // Placeholder for analytics integration
        console.log(`Event: ${eventName}`, eventData);
    }
}

// ============================================
// BUTTON INTERACTIONS & CTAs
// ============================================

class CTAManager {
    constructor() {
        this.heroCTABtn = document.querySelector('#hero-cta-btn');
        this.init();
    }

    init() {
        // Event delegation for CTA buttons
        const ctaButtons = document.querySelectorAll('.btn-primary');
        
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCTA(e));
        });
    }

    handleCTA(event) {
        const btn = event.target;
        const buttonText = btn.textContent.trim();

        // Add visual feedback
        this.addButtonFeedback(btn);

        // Analytics tracking
        this.trackCTAClick(buttonText);

        // Show notification or modal
        this.showNotification(`Welcome to ShoreSquad! ${buttonText}`);

        // Scroll to next section
        setTimeout(() => {
            const mapSection = document.querySelector('#map');
            if (mapSection) {
                mapSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 500);
    }

    addButtonFeedback(btn) {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 100);
    }

    trackCTAClick(buttonText) {
        console.log(`CTA clicked: ${buttonText}`);
        // Integration point for analytics services (Google Analytics, Mixpanel, etc.)
    }

    showNotification(message) {
        // Create and show a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #00C896;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease-in-out;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease-in-out reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// ============================================
// PERFORMANCE MONITORING
// ============================================

class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        // Log core web vitals when available
        this.measurePerformance();
        this.setupResourceObserver();
    }

    measurePerformance() {
        if ('PerformanceObserver' in window) {
            try {
                // Observe Largest Contentful Paint
                const observer = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
                });
                observer.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                console.log('Performance Observer not supported');
            }
        }

        // Log page load time
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        });
    }

    setupResourceObserver() {
        // Monitor resource loading
        if ('PerformanceObserver' in window) {
            const resourceObserver = new PerformanceObserver((list) => {
                const resources = list.getEntries();
                resources.forEach(resource => {
                    if (resource.duration > 1000) {
                        console.warn(`Slow resource: ${resource.name} (${resource.duration}ms)`);
                    }
                });
            });
            try {
                resourceObserver.observe({ entryTypes: ['resource'] });
            } catch (e) {
                console.log('Resource timing not available');
            }
        }
    }
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

class A11yEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeyboardNavigation();
        this.announceToScreenReaders();
    }

    setupKeyboardNavigation() {
        // Enhance keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // Close any open menus
                const mobileMenu = new MobileMenu();
                mobileMenu.closeMenu();
            }
        });
    }

    announceToScreenReaders() {
        // Create aria-live region for dynamic updates
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        document.body.appendChild(liveRegion);

        // Store reference for later use
        window.a11yLiveRegion = liveRegion;
    }

    announce(message) {
        if (window.a11yLiveRegion) {
            window.a11yLiveRegion.textContent = message;
        }
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🌊 ShoreSquad App Initializing...');

    // Initialize all components
    const mobileMenu = new MobileMenu();
    const smoothScroller = new SmoothScroller();
    const mapWidget = new MapWidget();
    const filterManager = new FilterManager();
    const ctaManager = new CTAManager();
    const performanceMonitor = new PerformanceMonitor();
    const a11yEnhancements = new A11yEnhancements();

    console.log('✅ ShoreSquad App Ready!');

    // Make components available globally for debugging
    window.ShoreSquad = {
        mobileMenu,
        smoothScroller,
        mapWidget,
        filterManager,
        ctaManager,
        performanceMonitor,
        a11yEnhancements
    };
});

// Handle cleanup on page unload
window.addEventListener('beforeunload', () => {
    console.log('👋 ShoreSquad - Thanks for using our app!');
});
