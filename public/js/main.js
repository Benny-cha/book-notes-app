// public/js/main.js

// ================================
// SIDEBAR COLLAPSE
// ================================
const sidebar     = document.getElementById('sidebar');
const collapseBtn = document.getElementById('collapseBtn');

if (collapseBtn && sidebar) {
  const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  if (isCollapsed) {
    sidebar.classList.add('collapsed');
    collapseBtn.innerHTML = '&#8250;';
  }

  collapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    const collapsed = sidebar.classList.contains('collapsed');
    collapseBtn.innerHTML = collapsed ? '&#8250;' : '&#8249;';
    localStorage.setItem('sidebarCollapsed', collapsed);
  });
}

// ================================
// HIGHLIGHT ACTIVE NAV LINK
// ================================
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  if (item.href === window.location.href) {
    item.style.backgroundColor = 'rgba(255,255,255,0.15)';
  }
});

// ================================
// AUTO EXPAND TEXTAREA
// ================================
const autoExpandTextareas = document.querySelectorAll('textarea.auto-expand');

autoExpandTextareas.forEach(textarea => {
  // Set initial height on page load
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';

  // Expand as user types
  textarea.addEventListener('input', () => {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  });
});