document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check local storage or system preference on load
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        html.classList.toggle('dark');
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // --- Mobile Sidebar Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function toggleSidebar() {
        const isClosed = sidebar.classList.contains('-translate-x-full');
        if (isClosed) {
            sidebar.classList.remove('-translate-x-full');
            sidebarOverlay.classList.remove('hidden');
            setTimeout(() => sidebarOverlay.classList.remove('opacity-0'), 10);
        } else {
            sidebar.classList.add('-translate-x-full');
            sidebarOverlay.classList.add('opacity-0');
            setTimeout(() => sidebarOverlay.classList.add('hidden'), 300);
        }
    }

    mobileMenuBtn.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', toggleSidebar);

    // --- Desktop Sidebar Toggle ---
    const desktopMenuBtn = document.getElementById('desktop-menu-btn');
    if (desktopMenuBtn) {
        desktopMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            
            // If we collapse, also collapse all open submenus to prevent messy visuals
            if (sidebar.classList.contains('collapsed')) {
                document.querySelectorAll('.nav-submenu.expanded').forEach(submenu => {
                    submenu.classList.remove('expanded');
                    submenu.previousElementSibling.classList.remove('open');
                });
            }
        });
    }

    // --- View Routing (Single Page App Feel) ---
    const navItems = document.querySelectorAll('[data-view]');
    const views = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetViewId = item.getAttribute('data-view');
            
            // Close mobile sidebar if open
            if (window.innerWidth < 768 && !sidebar.classList.contains('-translate-x-full')) {
                toggleSidebar();
            }

            // Update active state in nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show target view, hide others
            views.forEach(view => {
                if (view.id === `view-${targetViewId}`) {
                    view.classList.remove('hidden');
                    // Add slight animation restart
                    view.classList.remove('animate-fade-in');
                    void view.offsetWidth; // trigger reflow
                    view.classList.add('animate-fade-in');
                } else {
                    view.classList.add('hidden');
                }
            });
        });
    });
});

// --- Modal Functions ---
window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('hidden');
    // small timeout to allow display:block to apply before animating opacity
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('modal-show');
    }, 10);
};

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('opacity-0');
    modal.classList.remove('modal-show');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300); // match CSS transition duration
};

// --- Sidebar Submenu Toggle ---
window.toggleSubmenu = function(btn) {
    const sidebar = document.getElementById('sidebar');
    // Don't open submenus if sidebar is collapsed
    if (sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed'); // Optionally auto-expand, or just do nothing
    }

    const submenu = btn.nextElementSibling;
    btn.classList.toggle('open');
    if (submenu.classList.contains('expanded')) {
        submenu.classList.remove('expanded');
    } else {
        submenu.classList.add('expanded');
    }
};
