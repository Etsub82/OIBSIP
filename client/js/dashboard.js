/* ========== DASHBOARD ========== */

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();

  const user = getUser();

  // Populate UI with cached user immediately
  if (user) populateDashboard(user);

  // Fetch fresh profile from API
  try {
    const res = await fetch(`${API}/profile`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await res.json();

    if (data.success) {
      populateDashboard(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
    } else {
      // Token likely expired
      clearAuth();
      window.location.href = '/pages/login.html';
    }
  } catch {
    showToast('Could not fetch profile', 'error');
  }

  // Sidebar toggle (mobile)
  const hamburger = document.getElementById('hamburger');
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('sidebarOverlay');

  hamburger?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  });

  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  });

  // Logout button
  document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
});

function populateDashboard(user) {
  // Greeting
  const greetEl = document.getElementById('greeting');
  if (greetEl) greetEl.textContent = `Hello, ${user.name} 👋`;

  // Avatar initials
  document.querySelectorAll('.avatar').forEach(el => {
    el.textContent = (user.name || '?')[0].toUpperCase();
  });

  // Profile fields
  const setField = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setField('profileName',  user.name);
  setField('profileEmail', user.email);
  setField('profileJoined', user.joinedAt
    ? new Date(user.joinedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—');
}
