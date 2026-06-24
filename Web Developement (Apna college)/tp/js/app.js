/**
 * GeoAttend Pro - Main Application Logic
 * Pure Vanilla JS, no build steps required.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- STATE & DOM ELEMENTS ---
    const loginScreen = document.getElementById('loginScreen');
    const appScreen = document.getElementById('appScreen');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    
    const navItems = document.querySelectorAll('.nav-item[data-view]');
    const viewSections = document.querySelectorAll('.view-section');

    // Default "Admin" authentication flow simulation
    let isAuthenticated = false;

    // --- AUTHENTICATION ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = e.target.querySelector('button');
        
        // Button loading state animation
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class='bx bx-loader-alt bx-spin'></i> <span>Authenticating...</span>`;
        btn.disabled = true;

        // Simulate API delay
        setTimeout(() => {
            if (email && password) {
                // Success
                isAuthenticated = true;
                
                // Animate out login screen
                loginScreen.style.opacity = '0';
                loginScreen.style.transform = 'scale(1.05)';
                loginScreen.style.transition = 'all 0.5s ease';
                
                setTimeout(() => {
                    loginScreen.classList.add('hidden');
                    appScreen.classList.remove('hidden');
                    // Add slight entrance animation to app
                    appScreen.style.animation = "zoomIn 0.5s ease forwards";
                }, 500);

            } else {
                // Fail
                btn.innerHTML = originalText;
                btn.disabled = false;
                alert('Please enter your credentials');
                // Shake animation can be added here
            }
        }, 800);
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        isAuthenticated = false;
        
        // Hide app, show login
        appScreen.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        loginScreen.style.opacity = '1';
        loginScreen.style.transform = 'scale(1)';
        
        // Reset form button
        const btn = loginForm.querySelector('button');
        btn.innerHTML = `<span>Secure Login</span><i class='bx bx-right-arrow-alt'></i>`;
        btn.disabled = false;
    });

    // --- NAVIGATION & ROUTING ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            viewSections.forEach(view => {
                view.classList.add('hidden');
                view.classList.remove('zoom-in');
            });
            
            // Set active
            item.classList.add('active');
            
            // Show target view
            const targetViewId = item.getAttribute('data-view') + 'View';
            const targetView = document.getElementById(targetViewId);
            
            if (targetView) {
                targetView.classList.remove('hidden');
                // Re-trigger animation
                void targetView.offsetWidth; 
                targetView.classList.add('zoom-in');
            } else {
                // Show generic placeholder if view doesn't exist yet
                const placeholder = document.getElementById('geofencesView'); // repurpose as fallback
                placeholder.classList.remove('hidden');
                placeholder.querySelector('h2').textContent = item.querySelector('span').textContent;
            }
        });
    });

    // --- INTERACTIVE ELEMENTS (Micro-animations) ---
    // Add glowing trail effect to buttons
    const glowBtns = document.querySelectorAll('.glow-btn');
    glowBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            btn.style.setProperty('--mouse-x', `${x}px`);
            btn.style.setProperty('--mouse-y', `${y}px`);
        });
    });

});
