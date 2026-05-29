// Dark Mode System
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.classList.toggle('dark', savedTheme === 'dark');
updateIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    const theme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    updateIcon(theme);
    
    // Dispatch custom event for other scripts to react
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
});

function updateIcon(theme) {
    if (theme === 'dark') {
        themeIcon.setAttribute('data-lucide', 'sun');
    } else {
        themeIcon.setAttribute('data-lucide', 'moon');
    }
    // Re-render lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }
}
